import { createContext, useState } from "react";

const FavouriteContext = createContext({
  favourites: [],
  numberOfUserFavourites: 0,
  addFavourites: (favouriteMeetup) => {},
  removeFavourites: (meetupId) => {},
  itemIsFavourite: (meetupId) => {},
  toggleTheme: (theme) => {},
  newTheme: "Light",
});
export const FavouriteContextProvider = (props) => {
  const [userFavourites, setUserFavourites] = useState([]);
  const [theme, setTheme] = useState("Light");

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
    return userFavourites.some((meetup) => meetup.id === meetupId);
  };

  const changeThemeHandler = () => {
    setTheme((prev) => (prev === "Light" ? "Dark" : "Light"));
  };

  const context = {
    favourites: userFavourites,
    numberOfUserFavourite: userFavourites.length,
    addFavourites: addFavouriteHandler,
    removeFavourites: removeFavouriteHandler,
    itemIsFavourite: itemIsFavouriteHandler,
    toggleTheme: changeThemeHandler,
    newTheme: theme === "Light" ? "Dark" : "Light",
  };

  return (
    <FavouriteContext.Provider value={context}>
      {props.children}
    </FavouriteContext.Provider>
  );
};

export default FavouriteContext;
