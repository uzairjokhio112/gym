/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  images: string[];
  description: string;
  sizes: string[];
  fits: string;
  highlights: string[];
  isNew?: boolean;
}

export interface Collection {
  id: string;
  name: string;
  image: string;
  description: string;
}

export type ViewState = 'home' | 'shop' | 'trends' | 'profile' | 'product';
