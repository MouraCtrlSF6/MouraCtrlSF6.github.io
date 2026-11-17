import { Cross2Icon, HamburgerMenuIcon } from '@radix-ui/react-icons';
import { useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { ContactSection } from './ContactSection/ContactSection';
import { ProjectsSection } from './ProjectsSection/ProjectsSection';
import './site-menu.css';

export function SiteMenu() {
  const { t } = useTranslation();
  const menu = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  return (
    <>
      <button
        ref={trigger}
        type="button"
        className="menu-icon-button fixed left-2 top-2 z-20 text-stone-900"
        aria-label={t('menu.open')}
        aria-haspopup="dialog"
        aria-controls="site-menu"
        onClick={() => menu.current?.showModal()}
      >
        <HamburgerMenuIcon className="size-8" aria-hidden="true" />
      </button>
      <dialog
        id="site-menu"
        ref={menu}
        aria-label={t('menu.title')}
        onClose={() => trigger.current?.focus({ preventScroll: true })}
        className="fixed inset-y-0 left-0 m-0 h-dvh max-h-none w-full max-w-[18.75rem] overflow-y-auto overscroll-contain bg-stone-950 text-stone-50 shadow-xl backdrop:bg-stone-950/40"
        onClick={(event) => {
          if (event.target === event.currentTarget) menu.current?.close();
        }}
      >
        <form method="dialog" className="fixed left-2 top-2 z-10">
          <button type="submit" className="menu-icon-button text-stone-50" aria-label={t('menu.close')} autoFocus>
            <Cross2Icon className="size-7" aria-hidden="true" />
          </button>
        </form>
        <nav
          aria-label={t('menu.navigation')}
          className="grid min-h-full content-start gap-8 px-4 pb-8 pt-20"
        >
          <ProjectsSection />
          <ContactSection />
        </nav>
      </dialog>
    </>
  );
}
