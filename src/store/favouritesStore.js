import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const useFavouritesStore = create(
  persist(
    (set, get) => ({
      favourites: [],
      addFavourite: (destination) => {
        const { favourites } = get();
        if (!favourites.find(fav => fav.id === destination.id)) {
          set({ favourites: [...favourites, destination] });
        }
      },
      removeFavourite: (destinationId) => {
        const { favourites } = get();
        set({ favourites: favourites.filter(fav => fav.id !== destinationId) });
      },
      isFavourite: (destinationId) => {
        const { favourites } = get();
        return favourites.some(fav => fav.id === destinationId);
      },
      clearFavourites: () => set({ favourites: [] }),
      getFavouritesCount: () => {
        const { favourites } = get();
        return favourites.length;
      }
    }),
    {
      name: 'favourites-storage',
    }
  )
);

export default useFavouritesStore;
