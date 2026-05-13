import MeetupList from "../components/meetups/MeetupList";

const DUMMY_DATA = [
  {
    id: "m1",
    title: "This is a first meetup",
    image:
      "https://www.viajaquepassa.com.br/wp-content/uploads/2021/02/ponte_alexander_iii_paris.png",
    address: "Meetupstreet 5, 12345 Meetup City",
    description:
      "This is a first, amazing meetup which you definitely should not miss. It will be a lot of fun!",
  },
  {
    id: "m2",
    title: "This is a second meetup",
    image:
      "https://media1.thrillophilia.com/filestore/ywohe8spwyveo02o5win7lrksdw5_qqo3xiig7skzvs8f8pbbqmagz3im_shutterstock_451821826.webp",
    address: "Meetupstreet 5, 12345 Meetup City",
    description:
      "This is a first, amazing meetup which you definitely should not miss. It will be a lot of fun!",
  },
];

const AllMeetups = () => {
  fetch("https://meetup-5b824-default-rtdb.firebaseio.com/meetup.json")
    .then((response) => response.json())
    .then((data) => {
      console.log("request data:", data);
    });
  return (
    <div>
      <h1>All Meetups</h1>
      <section>
        <MeetupList meetups={DUMMY_DATA} />
        {/* <MeetupList meetups={newData} /> */}
      </section>
    </div>
  );
};
export default AllMeetups;
