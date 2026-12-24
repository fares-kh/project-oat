"use client";

import { useState } from "react";
import type { NutritionInfo } from "@/data/products";

export type ConfigurableMenuItem = {
  name: string;
  description?: string;
  nutrition?: NutritionInfo;
};

export type ConfigurableMenuPanel = {
  items: ConfigurableMenuItem[];
  assetSrc: string;
  assetAlt?: string;
};

export type ConfigurableMenuProps = {
  title?: string;
  matcha: ConfigurableMenuPanel;
  oatBowls: ConfigurableMenuPanel;
  className?: string;
};

type MenuTab = "matcha" | "oatBowls";

const MENU_TAB_TRANSITION_MS = 280;

function formatMacros(nutrition: NutritionInfo): string {
  return `Kcal: ${nutrition.energy_kcal} · P: ${nutrition.protein_g}g · C: ${nutrition.carbs_g}g · F: ${nutrition.fat_g}g`;
}

function MenuToggleButton({
  label,
  isActive,
  onSelect,
}: {
  label: string;
  isActive: boolean;
  onSelect: () => void;
}) {
  return (
    <h2 className="m-0 font-serif text-brand-primary-brown">
      <button
        type="button"
        onClick={onSelect}
        aria-pressed={isActive}
        className={`cursor-pointer border-0 bg-transparent p-0 font-inherit text-inherit transition-opacity hover:opacity-80 ${
          isActive
            ? "underline decoration-brand-primary-brown decoration-1 underline-offset-8"
            : "no-underline"
        }`}
      >
        {label}
      </button>
    </h2>
  );
}

function MenuItemBlock({ item }: { item: ConfigurableMenuItem }) {
  return (
    <article className="flex w-full min-w-0 flex-col gap-2 text-left">
      <h3 className="!text-left font-serif text-3xl font-normal leading-tight text-brand-primary-brown md:text-4xl">
        {item.name}
      </h3>
      {item.description ? (
        <p className="w-full max-w-none font-serif text-lg font-normal italic leading-snug text-brand-primary-brown md:text-xl">
          {item.description}
        </p>
      ) : null}
      {item.nutrition ? (
        <p className="font-sans text-sm font-bold text-brand-secondary-coral md:text-base">
          {formatMacros(item.nutrition)}
        </p>
      ) : null}
    </article>
  );
}

export default function ConfigurableMenu({
  title = "Our Menu",
  matcha,
  oatBowls,
  className,
}: ConfigurableMenuProps) {
  const [activeTab, setActiveTab] = useState<MenuTab>("oatBowls");
  const [panelVisible, setPanelVisible] = useState(true);

  const panel = activeTab === "matcha" ? matcha : oatBowls;
  const assetAlt =
    panel.assetAlt ?? (activeTab === "matcha" ? "Matcha" : "Oat bowl");

  const selectTab = (tab: MenuTab) => {
    if (tab === activeTab) {
      return;
    }

    setPanelVisible(false);
    window.setTimeout(() => {
      setActiveTab(tab);
      requestAnimationFrame(() => {
        setPanelVisible(true);
      });
    }, MENU_TAB_TRANSITION_MS);
  };

  const panelTransitionClass = `menu-panel-transition transition-opacity ease-out ${
    panelVisible ? "opacity-100" : "opacity-0"
  }`;
  const panelTransitionStyle = {
    transitionDuration: `${MENU_TAB_TRANSITION_MS}ms`,
  };

  return (
    <section
      id="menu"
      className={`relative w-full overflow-hidden bg-brand-off-white py-16 md:py-20 ${className ?? ""}`.trim()}
    >
      <h1 className="mb-10 font-serif text-brand-primary-brown">{title}</h1>

      <div className="mb-14 flex flex-wrap items-center justify-center gap-2 md:gap-8">
        <MenuToggleButton
          label="Oat Bowls"
          isActive={activeTab === "oatBowls"}
          onSelect={() => selectTab("oatBowls")}
        />
        <MenuToggleButton
          label="Matcha"
          isActive={activeTab === "matcha"}
          onSelect={() => selectTab("matcha")}
        />
      </div>

      <div className="relative grid grid-cols-1 lg:min-h-[720px] lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
        <div
          className={`relative z-10 flex w-full min-w-0 flex-col gap-8 px-6 pb-12 md:gap-9 md:px-12 md:pl-16 lg:pb-0 lg:pr-8 lg:pl-24 ${panelTransitionClass}`}
          style={panelTransitionStyle}
        >
          {panel.items.map((item) => (
            <MenuItemBlock key={`${activeTab}-${item.name}`} item={item} />
          ))}
        </div>

        <div
          className={`pointer-events-none relative hidden min-h-[400px] lg:block ${panelTransitionClass}`}
          style={panelTransitionStyle}
          aria-hidden
        >
          <img
            src={panel.assetSrc}
            alt={assetAlt}
            width={800}
            height={800}
            className="absolute right-0 top-1/2 size-[800px] max-w-none -translate-y-1/2 translate-x-1/3 object-contain"
          />
        </div>
      </div>
    </section>
  );
}