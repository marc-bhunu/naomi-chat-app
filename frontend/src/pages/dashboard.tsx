import React from "react";
import { Pencil, Plus, Trash2 } from "lucide-react";
import {
  Button,
  Input,
  Modal,
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalHeader,
  Pagination,
  Select,
  SelectItem,
  Spinner,
  Table,
  TableBody,
  TableCell,
  TableColumn,
  TableHeader,
  TableRow,
  Textarea,
  Tooltip,
} from "@heroui/react";

import DefaultLayout from "@/layouts/default";
import {
  useCreateQuestion,
  useDeleteQuestion,
  useUpdateQuestion,
} from "@/mutations/useQuestionMutations";
import { useGetAllQuestions } from "@/queries/useQuestionQueries.ts";
import {
  Category,
  CreateKnowledgeBaseQuestionRequest,
  ErrorResponseType,
  KnowledgeBaseQuestionResponse,
} from "@/types";
import { mapApiErrorsToFormErrors } from "@/utils/mapApiErrorsToFormErrors";
import { toastMessage } from "@/utils/toast-message";

const rowsPerPage = 10;
const categories: Category[] = [
  "ADMISSIONS",
  "PROGRAMMES",
  "FEES",
  "ACADEMIC_CALENDAR",
  "LIBRARY_SERVICES",
  "ICT_SUPPORT",
  "GENERAL_ENQUIRES",
];

const createEmptyQuestion = (): CreateKnowledgeBaseQuestionRequest => ({
  category: "ADMISSIONS",
  keywords: "",
  question: "",
  response: "",
});

const getQuestionValidationErrors = (
  values: CreateKnowledgeBaseQuestionRequest,
): Record<string, string> => {
  const errors: Record<string, string> = {};

  if (!values.category) {
    errors.category = "Category is required.";
  }

  if (!values.question.trim()) {
    errors.question = "Question is required.";
  }

  if (!values.response.trim()) {
    errors.response = "Response is required.";
  }

  if (!values.keywords.trim()) {
    errors.keywords = "Keywords are required.";
  }

  return errors;
};

const renderHoverText = (
  value: string,
  maxWidthClassName: string,
  tooltipClassName = "max-w-md",
) => (
  <Tooltip
    className={tooltipClassName}
    content={<div className="whitespace-pre-wrap text-sm">{value}</div>}
    delay={150}
  >
    <div
      className={`cursor-default truncate text-sm text-default-600 ${maxWidthClassName}`}
      title={value}
    >
      {value}
    </div>
  </Tooltip>
);

export function DashboardPage() {
  const [page, setPage] = React.useState(1);
  const [isModalOpen, setIsModalOpen] = React.useState(false);
  const [editingQuestion, setEditingQuestion] =
    React.useState<KnowledgeBaseQuestionResponse | null>(null);
  const [formValues, setFormValues] = React.useState(createEmptyQuestion);
  const [validationErrors, setValidationErrors] = React.useState<
    Record<string, string>
  >({});
  const [deletingId, setDeletingId] = React.useState<string | null>(null);

  const { data: response, isLoading: loading, isFetching } = useGetAllQuestions(
    page,
    rowsPerPage,
  );
  const createQuestionMutation = useCreateQuestion();
  const updateQuestionMutation = useUpdateQuestion();
  const deleteQuestionMutation = useDeleteQuestion();

  const items = response?.content ?? [];
  const totalPages = Math.max(response?.totalPages ?? 0, 1);
  const isSaving =
    createQuestionMutation.isPending || updateQuestionMutation.isPending;

  const resetModalState = () => {
    setEditingQuestion(null);
    setFormValues(createEmptyQuestion());
    setValidationErrors({});
  };

  const handleModalOpenChange = (open: boolean) => {
    setIsModalOpen(open);

    if (!open) {
      resetModalState();
    }
  };

  const openCreateModal = () => {
    resetModalState();
    setIsModalOpen(true);
  };

  const openEditModal = (question: KnowledgeBaseQuestionResponse) => {
    setEditingQuestion(question);
    setFormValues({
      category: question.category,
      keywords: question.keywords,
      question: question.question,
      response: question.response,
    });
    setValidationErrors({});
    setIsModalOpen(true);
  };

  const updateField = (
    field: keyof CreateKnowledgeBaseQuestionRequest,
    value: string,
  ) => {
    setFormValues((current) => ({
      ...current,
      [field]: value,
    }));
  };

  const handleFormSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const payload: CreateKnowledgeBaseQuestionRequest = {
      category: formValues.category,
      keywords: formValues.keywords.trim(),
      question: formValues.question.trim(),
      response: formValues.response.trim(),
    };
    const nextValidationErrors = getQuestionValidationErrors(payload);

    if (Object.keys(nextValidationErrors).length > 0) {
      setValidationErrors(nextValidationErrors);
      return;
    }

    setValidationErrors({});

    const mutationOptions = {
      onSuccess: () => {
        handleModalOpenChange(false);
        toastMessage({
          heading: editingQuestion ? "Question updated" : "Question created",
          description: editingQuestion
            ? "The knowledge base question was updated successfully."
            : "A new knowledge base question was added successfully.",
          variant: "success",
        });
      },
      onError: (error: any) => {
        const customError = error?.response?.data as ErrorResponseType;

        if (customError?.errors) {
          setValidationErrors(mapApiErrorsToFormErrors(customError));
          return;
        }

        toastMessage({
          heading: editingQuestion ? "Update failed" : "Create failed",
          description:
            customError?.message ??
            "Something went wrong while saving the question.",
          variant: "danger",
        });
      },
    };

    if (editingQuestion) {
      updateQuestionMutation.mutate(
        {
          id: editingQuestion.id,
          payload,
        },
        mutationOptions,
      );
      return;
    }

    createQuestionMutation.mutate(payload, mutationOptions);
  };

  const handleDelete = (question: KnowledgeBaseQuestionResponse) => {
    const confirmed = window.confirm(
      `Delete "${question.question}" from the knowledge base?`,
    );

    if (!confirmed) {
      return;
    }

    if (items.length === 1 && page > 1) {
      setPage((currentPage) => currentPage - 1);
    }

    setDeletingId(question.id);
    deleteQuestionMutation.mutate(question.id, {
      onSuccess: () => {
        toastMessage({
          heading: "Question deleted",
          description: "The knowledge base question has been removed.",
          variant: "success",
        });
      },
      onError: (error: any) => {
        const customError = error?.response?.data as ErrorResponseType;

        toastMessage({
          heading: "Delete failed",
          description:
            customError?.message ??
            "Something went wrong while deleting the question.",
          variant: "danger",
        });
      },
      onSettled: () => {
        setDeletingId(null);
      },
    });
  };

  const renderCell = (
    item: KnowledgeBaseQuestionResponse,
    columnKey: React.Key,
  ) => {
    const key = String(columnKey);

    if (key === "actions") {
      const isDeleting =
        deleteQuestionMutation.isPending && deletingId === item.id;

      return (
        <div className="flex items-center justify-end gap-2">
          <Tooltip content="Edit question">
            <Button
              isIconOnly
              color="primary"
              size="sm"
              startContent={<Pencil size={15} />}
              variant="light"
              onPress={() => openEditModal(item)}
            />
          </Tooltip>
          <Tooltip content="Delete question">
            <Button
              isIconOnly
              color="danger"
              isLoading={isDeleting}
              size="sm"
              startContent={isDeleting ? null : <Trash2 size={15} />}
              variant="light"
              onPress={() => handleDelete(item)}
            />
          </Tooltip>
        </div>
      );
    }

    if (key === "response") {
      return renderHoverText(item.response, "max-w-[320px]", "max-w-xl");
    }

    if (key === "question") {
      return renderHoverText(item.question, "max-w-[300px]", "max-w-lg");
    }

    if (key === "keywords") {
      return renderHoverText(item.keywords, "max-w-[220px]");
    }

    return item[key as keyof KnowledgeBaseQuestionResponse];
  };

  return (
    <DefaultLayout
      contentClassName="max-w-[1560px] px-3 sm:px-5 lg:px-6"
      navbarMaxWidth="full"
      navbarWrapperClassName="max-w-[1560px] px-3 sm:px-5 lg:px-6"
    >
      <section className="py-8">
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <h1 className="text-3xl font-semibold text-foreground">
              Knowledge Base Dashboard
            </h1>
            <p className="text-sm text-default-500">
              Create, update, and remove FAQ questions for the chatbot.
            </p>
          </div>

          <Button
            color="primary"
            startContent={<Plus size={18} />}
            onPress={openCreateModal}
          >
            Add Question
          </Button>
        </div>

        {loading ? (
          <div className="flex min-h-[320px] items-center justify-center">
            <Spinner color="primary" label="Loading questions..." size="lg" />
          </div>
        ) : (
          <Table
            aria-label="Knowledge base questions"
            bottomContent={
              <div className="flex w-full items-center justify-between gap-4 px-2">
                <p className="text-sm text-default-500">
                  Page {page} of {totalPages}
                </p>
                <Pagination
                  color="secondary"
                  isCompact
                  isDisabled={isFetching}
                  page={page}
                  showControls
                  showShadow
                  total={totalPages}
                  onChange={setPage}
                />
              </div>
            }
            className="mt-4"
            classNames={{
              table: "min-w-full",
              th: "h-10 bg-default-50 px-3 text-[11px] font-semibold uppercase tracking-[0.08em] text-default-500",
              td: "px-3 py-2 align-top",
              tr: "h-12",
              wrapper: "min-h-[320px]",
            }}
          >
            <TableHeader>
              <TableColumn key="category">Category</TableColumn>
              <TableColumn key="question">Question</TableColumn>
              <TableColumn key="response">Response</TableColumn>
              <TableColumn key="keywords">Keywords</TableColumn>
              <TableColumn align="end" key="actions">
                Actions
              </TableColumn>
            </TableHeader>
            <TableBody emptyContent="No questions found." items={items}>
              {(item) => (
                <TableRow key={item.id}>
                  {(columnKey) => (
                    <TableCell>{renderCell(item, columnKey)}</TableCell>
                  )}
                </TableRow>
              )}
            </TableBody>
          </Table>
        )}
      </section>

      <Modal
        isOpen={isModalOpen}
        scrollBehavior="inside"
        size="3xl"
        onOpenChange={handleModalOpenChange}
      >
        <ModalContent>
          {(onClose) => (
            <>
              <ModalHeader>
                {editingQuestion ? "Update Question" : "Add Question"}
              </ModalHeader>
              <ModalBody>
                <form
                  className="space-y-4"
                  id="question-form"
                  onSubmit={handleFormSubmit}
                >
                  <Select
                    disallowEmptySelection
                    errorMessage={validationErrors.category}
                    isInvalid={Boolean(validationErrors.category)}
                    label="Category"
                    placeholder="Select a category"
                    selectedKeys={[formValues.category]}
                    variant="bordered"
                    onSelectionChange={(keys) => {
                      if (keys === "all") {
                        return;
                      }

                      const [selectedKey] = Array.from(keys);

                      if (!selectedKey) {
                        return;
                      }

                      updateField(
                        "category",
                        String(
                          selectedKey,
                        ) as CreateKnowledgeBaseQuestionRequest["category"],
                      );
                    }}
                  >
                    {categories.map((category) => (
                      <SelectItem key={category}>
                        {category.replace(/_/g, " ")}
                      </SelectItem>
                    ))}
                  </Select>

                  <Input
                    errorMessage={validationErrors.question}
                    isInvalid={Boolean(validationErrors.question)}
                    label="Question"
                    placeholder="Enter the FAQ question"
                    value={formValues.question}
                    variant="bordered"
                    onValueChange={(value) => updateField("question", value)}
                  />

                  <Textarea
                    errorMessage={validationErrors.response}
                    isInvalid={Boolean(validationErrors.response)}
                    label="Response"
                    minRows={6}
                    placeholder="Enter the chatbot answer"
                    value={formValues.response}
                    variant="bordered"
                    onValueChange={(value) => updateField("response", value)}
                  />

                  <Input
                    errorMessage={validationErrors.keywords}
                    isInvalid={Boolean(validationErrors.keywords)}
                    label="Keywords"
                    placeholder="Comma-separated keywords"
                    value={formValues.keywords}
                    variant="bordered"
                    onValueChange={(value) => updateField("keywords", value)}
                  />
                </form>
              </ModalBody>
              <ModalFooter>
                <Button
                  variant="light"
                  onPress={() => {
                    onClose();
                    resetModalState();
                  }}
                >
                  Cancel
                </Button>
                <Button
                  color="primary"
                  form="question-form"
                  isLoading={isSaving}
                  type="submit"
                >
                  {editingQuestion ? "Save Changes" : "Create Question"}
                </Button>
              </ModalFooter>
            </>
          )}
        </ModalContent>
      </Modal>
    </DefaultLayout>
  );
}
