import { createContext, useContext, useState, useEffect, useMemo } from 'react';
import { formatZAR } from '../api/client';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    try {
      const saved = localStorage.getItem('tt_unik_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [purchaseMode, setPurchaseMode] = useState('CASH');

  const [budgetLimit, setBudgetLimitState] = useState(() => {
    try {
      const saved = localStorage.getItem('tt_unik_budget_limit');
      const parsed = Number(saved);
      return saved && !Number.isNaN(parsed) && parsed > 0 ? parsed : null;
    } catch {
      return null;
    }
  });

  const [budgetAlert, setBudgetAlert] = useState('');

  useEffect(() => {
    localStorage.setItem('tt_unik_cart', JSON.stringify(items));
  }, [items]);

  const setBudgetLimit = (amount) => {
    const cleaned = String(amount ?? '').replace(/[^0-9.]/g, '');
    const num = Number(cleaned);

    if (!cleaned || Number.isNaN(num) || num <= 0) {
      setBudgetLimitState(null);
      localStorage.removeItem('tt_unik_budget_limit');
      setBudgetAlert('');
    } else {
      setBudgetLimitState(num);
      localStorage.setItem('tt_unik_budget_limit', String(num));
      setBudgetAlert('');
    }
  };

  const totalItems = useMemo(
    () => items.reduce((sum, item) => sum + Number(item.quantity || 1), 0),
    [items]
  );

  const subtotal = useMemo(
    () =>
      items.reduce(
        (sum, item) => sum + Number(item.unit_price || 0) * Number(item.quantity || 1),
        0
      ),
    [items]
  );

  const remainingBudget =
    budgetLimit !== null ? Math.max(0, Number(budgetLimit) - Number(subtotal)) : null;

  const allCreditEligible = useMemo(
    () => items.length > 0 && items.every((item) => Boolean(item.is_credit_eligible ?? true)),
    [items]
  );

  const addToCart = (product, variant = null, quantity = 1) => {
    const unitPrice =
      Number(product.retail_price || 0) + Number(variant?.price_adjustment || 0);
    const qty = Number(quantity || 1);
    const addedCost = unitPrice * qty;

    if (budgetLimit !== null && subtotal + addedCost > budgetLimit) {
      const msg = `Budget limit of ${formatZAR(budgetLimit)} reached! Adding "${product.name}" (${formatZAR(addedCost)}) would exceed your remaining budget of ${formatZAR(remainingBudget)}.`;
      setBudgetAlert(msg);
      return { ok: false, message: msg };
    }

    setBudgetAlert('');
    const key = `${product.id}-${variant?.id || 'base'}`;

    setItems((prev) => {
      const existing = prev.find((i) => i.key === key);
      if (existing) {
        return prev.map((i) =>
          i.key === key ? { ...i, quantity: Number(i.quantity || 1) + qty } : i
        );
      }
      return [
        ...prev,
        {
          key,
          product_id: product.id,
          product_variant_id: variant?.id || null,
          name: product.name,
          variant_name: variant?.variant_name || null,
          image: product.primary_image || product.image,
          unit_price: unitPrice,
          quantity: qty,
          is_credit_eligible: product.is_credit_eligible ?? 1
        }
      ];
    });

    return { ok: true };
  };

  const updateQuantity = (key, delta) => {
    setItems((prev) => {
      const target = prev.find(
        (i, idx) =>
          (i.key || `${i.product_id || i.id}-${i.product_variant_id || 'base'}`) === key ||
          `${i.key || `${i.product_id || i.id}-${i.product_variant_id || 'base'}`}-${idx}` === key
      );
      if (!target) return prev;

      if (delta > 0 && budgetLimit !== null) {
        const nextTotal = subtotal + Number(target.unit_price || 0) * delta;
        if (nextTotal > budgetLimit) {
          setBudgetAlert(
            `Cannot increase quantity: cart total would exceed your ${formatZAR(budgetLimit)} budget.`
          );
          return prev;
        }
      }

      setBudgetAlert('');
      return prev
        .map((i) => (i === target ? { ...i, quantity: Number(i.quantity || 1) + delta } : i))
        .filter((i) => Number(i.quantity || 0) > 0);
    });
  };

  const removeFromCart = (key) => {
    setBudgetAlert('');
    setItems((prev) =>
      prev.filter(
        (i, idx) =>
          (i.key || `${i.product_id || i.id}-${i.product_variant_id || 'base'}`) !== key &&
          `${i.key || `${i.product_id || i.id}-${i.product_variant_id || 'base'}`}-${idx}` !== key
      )
    );
  };

  const clearCart = () => {
    setBudgetAlert('');
    setItems([]);
  };

  return (
    <CartContext.Provider
      value={{
        items,
        totalItems,
        purchaseMode,
        setPurchaseMode,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        subtotal,
        allCreditEligible,
        budgetLimit,
        setBudgetLimit,
        remainingBudget,
        budgetAlert,
        setBudgetAlert
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}