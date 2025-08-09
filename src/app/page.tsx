import Link from "next/link";

export default function Home() {
  return (
    <div className="text-center py-10">
      <h1 className="text-sm font-bold mb-6">
        Hey There! Welcome to{" "}
        <span className="hover:text-blue-300 transition duration-300 ease-in-out">
          Rick
        </span>{" "}
        and <span className="hover:text-yellow-300 transition duration-300 ease-in-out">Morty</span> Wiki
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
        <Link
          href="/characters"
          className="bg-blue-300 text-black p-6 rounded-md hover:bg-blue-400 hover:-translate-y-1 transition duration-300 ease-in-out"
        >
          <h2 className="text-sm font-semibold">Characters</h2>
          <p>Meet all the characters</p>
        </Link>
        <Link
          href="/episodes"
          className="bg-white text-black p-6 rounded-md hover:bg-gray-200 hover:-translate-y-1 transition duration-300 ease-in-out"
        >
          <h2 className="text-sm font-semibold">Episodes</h2>
          <p>Watch all the episodes</p>
        </Link>
        <Link
          href="/locations"
          className="bg-yellow-200 text-black p-6 rounded-md hover:bg-yellow-300 hover:-translate-y-1 transition duration-300 ease-in-out"
        >
          <h2 className="text-sm font-semibold">Locations</h2>
          <p>Discover all the Locations</p>
        </Link>
      </div>

      <div className="flex flex-col md:flex-row justify-center items-center gap-6">
        <div className="bg-white text-sm rounded-md text-black p-[10px] md:w-1/2 mt-6">
          <div className="flex justify-start">
            <span className="font-bold text-sm">
              What is the story of Rick and Morty?
            </span>{" "}
          </div>
          <div className="text-justify mt-4">
            Rick and Morty follows the adventures of drunk scientist Rick and
            his cowardly grandson, Morty. The series follows a procedural
            formula, in which weekly episodes tell isolated stories, with one or
            two connections throughout the seasons, but focused on weekly
            situations through time and space. The show was created in 2013 by
            Dan Harmon, known for creating the sitcom Community, and Justin
            Roiland, an actor known for voicing Count Lemongrab in Adventure
            Time. Rick and Morty was created shortly after Harmon was fired from
            his position as showrunner for Community during the fourth season in
            2012 due to bad behavior on the set of the series.
          </div>
        </div>
        <div className="bg-white text-sm rounded-md text-black p-[10px] md:w-1/2 mt-6">
          <div className="flex justify-start">
            <span className="font-bold text-sm">
              Who are the characters and cast of Rick and Morty?
            </span>{" "}
          </div>
          <div className="text-justify mt-4">
            Even though it introduces new faces every week, Rick and Morty
            focuses on the two main characters (as the name suggests), as well
            as their family. Rick is a brilliant scientist and highly skilled
            inventor, but lost in drink and disillusionment. Morty, on the other
            hand, is an ordinary boy, perhaps even a little slow for his age,
            who always finds himself dragged into his grandfather's messes. Both
            are played by Justin Roiland in English. In addition to them, other
            recurring characters are Summer (Spencer Grammer), Morty's snobby
            sister; Beth (Sarah Chalke), Rick's daughter and Morty's mother; and
            Jerry (Chris Parnell), Morty's clumsy father — much to Rick's
            dismay, who doesn't like his son-in-law very much.
          </div>
        </div>
      </div>
    </div>
  );
}
