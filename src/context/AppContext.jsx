import React, { createContext, useState, useContext, useEffect } from 'react';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [inquiryItems, setInquiryItems] = useState(() => {
    const saved = localStorage.getItem('mudra_inquiry');
    return saved ? JSON.parse(saved) : [];
  });

  const [compareItems, setCompareItems] = useState(() => {
    const saved = localStorage.getItem('mudra_compare');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('mudra_inquiry', JSON.stringify(inquiryItems));
  }, [inquiryItems]);

  useEffect(() => {
    localStorage.setItem('mudra_compare', JSON.stringify(compareItems));
  }, [compareItems]);

  const addToInquiry = (product, quantity = 1) => {
    setInquiryItems(prev => {
      const exists = prev.find(item => item.id === product.id);
      if (exists) {
        return prev.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      return [...prev, { ...product, quantity }];
    });
  };

  const removeFromInquiry = (id) => {
    setInquiryItems(prev => prev.filter(item => item.id !== id));
  };

  const updateInquiryQuantity = (id, quantity) => {
    setInquiryItems(prev => prev.map(item => 
      item.id === id ? { ...item, quantity: Math.max(1, quantity) } : item
    ));
  };

  const clearInquiry = () => {
    setInquiryItems([]);
  };

  const addToCompare = (product) => {
    setCompareItems(prev => {
      if (prev.find(item => item.id === product.id)) return prev;
      if (prev.length >= 3) {
        alert("You can only compare up to 3 products.");
        return prev;
      }
      return [...prev, product];
    });
  };

  const removeFromCompare = (id) => {
    setCompareItems(prev => prev.filter(item => item.id !== id));
  };

  const clearCompare = () => {
    setCompareItems([]);
  };

  return (
    <AppContext.Provider value={{
      inquiryItems,
      addToInquiry,
      removeFromInquiry,
      updateInquiryQuantity,
      clearInquiry,
      compareItems,
      addToCompare,
      removeFromCompare,
      clearCompare
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  return useContext(AppContext);
};
