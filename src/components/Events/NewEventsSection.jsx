import { useQuery } from '@tanstack/react-query';
import LoadingIndicator from '../UI/LoadingIndicator.jsx';
import ErrorBlock from '../UI/ErrorBlock.jsx';
import EventItem from './EventItem.jsx';
import { fetchEvents } from '../../utils/http.js';

export default function NewEventsSection() {

  // the code that sends the request has to thow an error in case of bad stuff so that isError can be true

  const { data, isPending, isError, error } = useQuery(  // the data variable holds the actual request data as the value once the query is done
    {
      queryKey: ['events'], // this is an indentifier that will be used for identifying the data later
      queryFn: fetchEvents,
      staleTime: 0, // after how much time it should fetch changed data that has changed from the cache in (ms). // this helps to make sure no unneccesary requests are sent. default is 0ms
      gcTime: 5000 // (garbage collection time) how long the data in the cache will be kept around. 
    }
  );

  let content;

  if (isPending) {
    content = <LoadingIndicator />;
  }

  if (isError) {
    content = (
      <ErrorBlock title="An error occurred" message={error?.info.message || "Failed to fetch events"} />
    );
  }

  if (data) {
    content = (
      <ul className="events-list">
        {data.map((event) => (
          <li key={event.id}>
            <EventItem event={event} />
          </li>
        ))}
      </ul>
    );
  }

  return (
    <section className="content-section" id="new-events-section">
      <header>
        <h2>Recently added events</h2>
      </header>
      {content}
    </section>
  );
}
