import { createContext, useContext } from 'react';

/** Lets a MenuItem close the Menu that opened it. */
export const MenuContext = createContext<{ close?: () => void }>({});
export const useMenuContext = () => useContext(MenuContext);
