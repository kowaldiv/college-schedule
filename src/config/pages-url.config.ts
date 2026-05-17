class DASHBOARD {
  private root = '';

  private withRoot(path: string) {
    return `${this.root}${path}`;
  }

  HOME = this.root || "/";

  SCHEDULE_PAGE = this.withRoot("/welcome");
}

export const DASHBOARD_PAGES = new DASHBOARD();
