import { LionLogo } from './lion-logo';

export function Logo() {
  return (
    <div className="flex items-center gap-3 font-bold text-lg text-sidebar-foreground group-data-[collapsible=icon]:hidden">
      <div className="bg-sidebar-background text-sidebar-primary p-1 rounded-lg">
        <LionLogo className="h-8 w-8" />
      </div>
      <span className="font-headline">INDIA INSIGHTS</span>
    </div>
  );
}

export function LogoIcon() {
    return (
        <div className="bg-sidebar-background text-sidebar-primary p-1 rounded-lg">
            <LionLogo className="h-8 w-8" />
        </div>
    )
}
