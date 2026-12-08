import type { Metadata } from 'next';
import Header from '@/components/Header';
import InstantPotRecipes from '@/components/InstantPotRecipes';

export const metadata: Metadata = {
  title: 'DualZone Dinners | Instant Pot Recipes',
};

export default function InstantPotPage() {
  return (
    <>
      <Header />
      <InstantPotRecipes />
    </>
  );
}
