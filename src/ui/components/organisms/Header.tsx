import logo from "@/public/favicon.svg";
import { Button } from "@/src/ui/components/atoms/Button";
import { Typography } from "@/src/ui/components/atoms/Typography";

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full bg-background/80 backdrop-blur-md border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            <div className="flex items-center gap-2 md:gap-3">
              <div className="h-8 w-8 md:h-10 md:w-10 flex items-center justify-center">
                <img
                  src={logo}
                  className="h-full w-full object-contain"
                  alt="Brainz Расписание"
                />
              </div>
              <Typography
                as="h1"
                variant="h5"
                className="hidden sm:block font-bold bg-linear-to-r from-primary to-primary/60 bg-clip-text text-transparent"
              >
                Brainz Расписание
              </Typography>
              <Typography
                as="span"
                variant="body1"
                className="sm:hidden font-bold"
              >
                Brainz
              </Typography>
            </div>
            <Button>
              📅 <span className="sm:inline hidden">Получить расписание</span>
            </Button>
          </div>
        </div>
      </header>
  )
}