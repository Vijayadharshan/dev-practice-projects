export function Filter({setFilter}) {

  return (
    <>
      <button id="all" onClick={() => setFilter("all")}> ALL </button>
      <button id="upcoming" onClick={() => setFilter("upcoming")}> UPCOMING </button>
      <button id="completed" onClick={() => setFilter("completed")}> COMPLETED </button>
    </>
  );
}