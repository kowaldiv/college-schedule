import { Typography } from "../atoms/Typography";

export function ErrorBadge({ errorMessage }: { errorMessage: string | null }) {
  return (
    <>
      {errorMessage ? (
        <Typography variant="h6" className="text-red-600 text-sm mt-1 block">
          {errorMessage}
        </Typography>
      ) : (
        ""
      )}
    </>
  );
}
