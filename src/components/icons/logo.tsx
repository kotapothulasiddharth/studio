import { LionLogo } from './lion-logo';

export function Logo() {
  return (
    <div className="flex items-center gap-3 font-bold text-lg text-sidebar-foreground group-data-[collapsible=icon]:hidden">
      <div className="bg-sidebar-accent text-sidebar-accent-foreground p-2 rounded-lg">
        <LionLogo className="h-5 w-5" />
      </div>
      <span className="font-headline">INDIA INSIGHTS</span>
    </div>
  );
}

export function LogoIcon() {
    return (
        <div className="bg-sidebar-accent text-sidebar-accent-foreground p-2 rounded-lg">
            <LionLogo className="h-5 w-5" />
        </div>
    )
}
