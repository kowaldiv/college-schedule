import { Loader } from "../ui/components/atoms/Loader";

export function LoadingPage() {
  return (
    <div className="min-h-dvh w-full flex justify-center items-center">
      <Loader />
    </div>
  )
}