import { createContext, useCallback, useContext, useMemo } from "react";
import useLocalStorage from "../hooks/useLocalStorage.js";
import { DISHES } from "../data/menuData.js";

const MenuSelectionContext = createContext(null);

const DEFAULT_EVENT = {
  name: "",
  eventType: "Wedding",
  eventDate: "",
  guestCount: "",
  location: "",
  customRequests: "",
};

export function MenuSelectionProvider({ children }) {
  const [selectedIds, setSelectedIds] = useLocalStorage(
    "stc-menu-selection",
    []
  );
  const [eventDetails, setEventDetails] = useLocalStorage(
    "stc-event-draft",
    DEFAULT_EVENT
  );

  const toggleDish = useCallback(
    (id) => {
      setSelectedIds((prev) =>
        prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
      );
    },
    [setSelectedIds]
  );

  const removeDish = useCallback(
    (id) => {
      setSelectedIds((prev) => prev.filter((x) => x !== id));
    },
    [setSelectedIds]
  );

  const clearAll = useCallback(() => {
    setSelectedIds([]);
  }, [setSelectedIds]);

  const isSelected = useCallback(
    (id) => selectedIds.includes(id),
    [selectedIds]
  );

  const selectedItems = useMemo(() => {
    const selectedSet = new Set(selectedIds);
    return DISHES.filter((dish) => selectedSet.has(dish.id));
  }, [selectedIds]);

  const groupedItems = useMemo(() => {
    const groups = new Map();
    selectedItems.forEach((dish) => {
      if (!groups.has(dish.category)) {
        groups.set(dish.category, []);
      }
      groups.get(dish.category).push(dish);
    });
    return Array.from(groups, ([category, items]) => ({ category, items }));
  }, [selectedItems]);

  const value = useMemo(
    () => ({
      selectedIds,
      selectedItems,
      groupedItems,
      totalCount: selectedItems.length,
      eventDetails,
      setEventDetails,
      toggleDish,
      removeDish,
      clearAll,
      isSelected,
    }),
    [
      selectedIds,
      selectedItems,
      groupedItems,
      eventDetails,
      setEventDetails,
      toggleDish,
      removeDish,
      clearAll,
      isSelected,
    ]
  );

  return (
    <MenuSelectionContext.Provider value={value}>
      {children}
    </MenuSelectionContext.Provider>
  );
}

export function useMenuSelection() {
  const context = useContext(MenuSelectionContext);
  if (!context) {
    throw new Error(
      "useMenuSelection must be used within a MenuSelectionProvider"
    );
  }
  return context;
}
