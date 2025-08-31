import React from "react";

const playlists = [
  { title: "N95", artist: "Kendrick Lamar" },
  { title: "Women", artist: "Doja Cat" },
  { title: "Wait For U", artist: "Future, Tems" },
  { title: "Blinding Lights", artist: "The Weeknd" },
  { title: "Cooped Up", artist: "Roddy Ricch" },
  { title: "N95", artist: "Roddy Ricch" },
];

const trendingSongs = [
  { title: "Trending Songs", description: "Top trending hits, refreshed daily" },
  { title: "Trending Songs", description: "Top trending hits, refreshed daily" },
  { title: "Trending Songs", description: "Top trending hits, refreshed daily" },
];

const Top10List = () => (
  <div className=" p-4 rounded-lg w-80 border border-gray-700 overflow-auto">
    <h3 className=" font-bold">Top 10 from this week</h3>
    <p className=" text-sm">Based on your preferences</p>
    <div className="my-5">
      <img src="https://bootstrapdemos.adminmart.com/modernize/dist/assets/images/music/top10-1.jpg" alt="Viral Hits" className="rounded-lg mb-2 my-5" />
      <img src="https://bootstrapdemos.adminmart.com/modernize/dist/assets/images/music/top10-2.jpg" alt="Punjabi Club" className="rounded-lg my-5" />
      <img src="https://bootstrapdemos.adminmart.com/modernize/dist/assets/images/music/top10-3.jpg" alt="Punjabi Club" className="rounded-lg my-5" />
    </div>
  </div>
);

const TopPlaylist = () => (
  <div className=" p-4 rounded-lg w-96 border border-gray-700 overflow-auto">
    <h3 className=" font-bold">Top Playlist</h3>
    <p className="text-gray-400 text-sm">Based on your choice</p>
    <ul className="mt-3">
      {playlists.map((song, index) => (
        <li key={index} className="flex justify-between items-center py-2 border-b border-gray-700">
          <div>
            <p className=" font-medium">{song.title}</p>
            <p className="text-gray-400 text-sm">{song.artist}</p>
          </div>
          <button className="text-blue-400">❤</button>
        </li>
      ))}
    </ul>
  </div>
);

const MostPopular = () => (
  <div className=" p-4 rounded-lg w-80 border border-gray-700 ">
    <h3 className=" font-bold">Most Popular this week</h3>
    <p className="text-gray-400 text-sm">Based on your preferences</p>
    <div className="mt-3">
      {trendingSongs.map((song, index) => (
        <div key={index} className="flex items-center gap-3 mb-3">
          <button className="bg-blue-500 p-3 rounded-full">▶</button>
          <div>
            <p className=" font-medium">{song.title}</p>
            <p className=" text-sm text-gray-500">{song.description}</p>
          </div>
        </div>
      ))}
    </div>
  </div>
);

const MusicDashboard = () => (
  <div className="flex gap-4 p-5 border rounded border-gray-700 h-[50vh] overflow-auto">
    <Top10List />
    <TopPlaylist />
    <MostPopular />
  </div>
);

export default MusicDashboard;
