'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { Input } from '@/components/ui/input';
import { WhatsAppButton } from '@/components/WhatsAppButton';
import { areaName, filterAreas } from '@/lib/areas';
import { cn } from '@/lib/utils';

export function AreaChecker({ placement = 'area-checker', className }) {
  const t = useTranslations('areaChecker');
  const wa = useTranslations('wa');
  const locale = useLocale();
  const listId = useId();
  const boxRef = useRef(null);
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const [selected, setSelected] = useState(null);

  const results = filterAreas(query);

  useEffect(() => {
    function onDoc(event) {
      if (!boxRef.current?.contains(event.target)) setOpen(false);
    }
    document.addEventListener('pointerdown', onDoc);
    return () => document.removeEventListener('pointerdown', onDoc);
  }, []);

  useEffect(() => {
    setActive(0);
  }, [query]);

  function choose(area) {
    setSelected(area);
    setQuery(areaName(area, locale));
    setOpen(false);
  }

  function onKeyDown(event) {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setOpen(true);
      setActive((index) => Math.min(index + 1, Math.max(results.length - 1, 0)));
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActive((index) => Math.max(index - 1, 0));
    } else if (event.key === 'Escape') {
      setOpen(false);
    } else if (event.key === 'Enter' && open && results[active]) {
      event.preventDefault();
      choose(results[active]);
    }
  }

  const typed = query.trim();
  let message = wa('general');
  let status = null;
  let areaValue = '';

  if (selected && areaName(selected, locale) === typed) {
    message = wa('areaKnown', { area: areaName(selected, locale) });
    status = selected.group === 'core' ? t('statusCore', { area: areaName(selected, locale) }) : t('statusAsk', { area: areaName(selected, locale) });
    areaValue = selected.en;
  } else if (typed) {
    message = wa('areaCustom', { area: typed });
    status = t('statusCustom', { area: typed });
    areaValue = typed;
  }

  return (
    <div ref={boxRef} className={cn('relative max-md:pe-20', className)}>
      <label htmlFor={`${listId}-input`} className="text-sm font-semibold">
        {t('label')}
      </label>
      <div className="relative mt-2">
        <Input
          id={`${listId}-input`}
          role="combobox"
          aria-expanded={open}
          aria-controls={listId}
          aria-autocomplete="list"
          autoComplete="off"
          dir="auto"
          placeholder={t('placeholder')}
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setSelected(null);
            setOpen(true);
          }}
          onPointerDown={() => setOpen(true)}
          onKeyDown={onKeyDown}
        />
        {open ? (
          <ul
            id={listId}
            role="listbox"
            aria-label={t('listLabel')}
            className="absolute z-20 mt-2 max-h-72 w-full overflow-auto rounded-2xl border border-border bg-card p-1 shadow-xl"
          >
            {results.length === 0 ? (
              <li className="px-3 py-3 text-sm text-muted-foreground">{t('empty')}</li>
            ) : (
              results.map((area, index) => (
                <li key={area.id} role="option" aria-selected={index === active}>
                  <button
                    type="button"
                    className={cn(
                      'flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-start text-sm',
                      index === active ? 'bg-[#0066FF]/10' : 'hover:bg-foreground/5'
                    )}
                    onMouseEnter={() => setActive(index)}
                    onClick={() => choose(area)}
                  >
                    <span>{areaName(area, locale)}</span>
                    <span className="shrink-0 text-xs text-muted-foreground">
                      {area.group === 'core' ? t('core') : t('ask')}
                    </span>
                  </button>
                </li>
              ))
            )}
          </ul>
        ) : null}
      </div>
      {status ? <p className="mt-3 text-sm text-muted-foreground">{status}</p> : null}
      <WhatsAppButton
        message={message}
        placement={placement}
        area={areaValue}
        size="lg"
        className="mt-4 w-full"
      >
        {t('submit')}
      </WhatsAppButton>
      <p className="mt-2 text-xs text-muted-foreground">{t('hint')}</p>
    </div>
  );
}
