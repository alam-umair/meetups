import { useContext } from "react";
import FavouriteContext from "../store/favourites-context";
import MeetupItem from "../components/meetups/MeetupItem";

const Favourites = () => {
  const favouriteCtx = useContext(FavouriteContext);

  let content;

  if (favouriteCtx.numberOfUserFavourites === 0) {
    content = <p>There is no Favourite yet, keep adding some</p>;
  } else if (favouriteCtx.numberOfUserFavourite > 0) {
    content = favouriteCtx.favourites.map((meetup) => (
      <MeetupItem
        key={meetup.id}
        id={meetup.id}
        image={meetup.image}
        title={meetup.title}
        description={meetup.description}
        address={meetup.address}
      />
    ));
  }

  return (
    <section>
      <h1>Favourites</h1>
      {content}
    </section>
  );
};
export default Favourites;
