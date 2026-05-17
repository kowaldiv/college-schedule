export function ErrorBadge({
  errorMessage,
}: {
  errorMessage: string | null;
}) {
  return (
    <>
      {errorMessage ? (
        <span className="text-red-600 text-sm mt-1 block">{errorMessage}</span>
      ) : (
        ""
      )}
    </>
  );
}
