import { createContext, useState } from "react";

const FavouriteContext = createContext({
  favourites: [],
  numberOfUserFavourites: 0,
  addFavourites: (favouriteMeetup) => {},
  removeFavourites: (meetupId) => {},
  itemIsFavourite: (meetupId) => {},
});
export const FavouriteContextProvider = (props) => {
  const [userFavourites, setUserFavourites] = useState([]);

  const addFavouriteHandler = (favouriteMeetup) => {
    setUserFavourites((prevUserFavourite) => {
      return prevUserFavourite.concat(favouriteMeetup);
    });
  };

  const removeFavouriteHandler = (meetupId) => {
    setUserFavourites((prevUserFavourite) => {
      return prevUserFavourite.filter((meetup) => meetup.id !== meetupId.id);
    });
  };

  const itemIsFavouriteHandler = (meetupId) => {
    return userFavourites.some((meetup) => meetup.id == meetupId);
  };

  const context = {
    favourites: userFavourites,
    numberOfUserFavourite: userFavourites.length,
    addFavourites: addFavouriteHandler,
    removeFavourites: removeFavouriteHandler,
    itemIsFavourite: itemIsFavouriteHandler,
  };

  return (
    <FavouriteContext.Provider value={context}>
      {props.children}
    </FavouriteContext.Provider>
  );
};

export default FavouriteContext;
