import { useEffect, useState } from "react";

type ResendCountDownProps = {
    onResend: () => void;
    styles: string;
};

const COUNTDOWN_SECONDS = 120;

export default function ResendCountdown({ onResend, styles }: ResendCountDownProps) {
    const [secondsLeft, setSecondsLeft] = useState(COUNTDOWN_SECONDS);
    const [canResend, setCanResend] = useState(false);


    useEffect(() => {
        const storedTimestamp = localStorage.getItem("resendTimestamp");
        if (storedTimestamp) {
            const elapsed = Math.floor((Date.now() - parseInt(storedTimestamp, 10)) / 1000);
            const remaining = COUNTDOWN_SECONDS - elapsed;
            if (remaining > 0) {
                setSecondsLeft(remaining);
                setCanResend(false);
            } else {
                setSecondsLeft(0);
                setCanResend(true);
            }
        } else {
            setCanResend(true);
        }
    }, []);


    useEffect(() => {
        if (secondsLeft > 0) {
            const timer = setTimeout(() => setSecondsLeft((prev) => prev - 1), 1000);
            return () => clearTimeout(timer);
        } else {
            setCanResend(true);
        }
    }, [secondsLeft]);

    const handleResend = () => {
        if (!canResend) return;
        onResend();
        localStorage.setItem("resendTimestamp", Date.now().toString());
        setSecondsLeft(COUNTDOWN_SECONDS);
        setCanResend(false);
    };

    return (
        <>
            {canResend ? (
                <button onClick={handleResend} className={styles}>
                    Resend Email
                </button>
            ) : (
                <span>
                    Resend available in {Math.floor(secondsLeft / 60)}:
                    {(secondsLeft % 60).toString().padStart(2, "0")}
                </span>
            )}
        </>
    );
}
