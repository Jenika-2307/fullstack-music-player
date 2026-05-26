import axios from "axios";

const getSongs = async (req, res) => {
  try {
    const response = await axios.get(
      `https://api.jamendo.com/v3.0/tracks/?client_id=11e10426&format=jsonpretty&limit=15`
    );

    res.status(200).json(response.data);
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ message: error.message });
  }
};

const getPlaylistByTag = async (req, res) => {
  try {
    const tag = (req.params.tag || req.query.tag || "").toString().trim();

    if (!tag) return res.status(400).json({ message: "Missing Tag Parameters" });

    const limit = parseInt(req.query.limit ?? "10", 10) || 10;

    const response = await axios.get("https://api.jamendo.com/v3.0/tracks/", {
      params: {
        client_id: "11e10426",
        format: "jsonpretty",
        tags: tag,
        limit,
      },
    });

    return res.status(200).json(response.data);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Failed to fetch" });
  }
};

const toggleFavourite = async (req, res) => {
  try {
    const user = req.user;
    const song = req.body.song;

    // 🔐 protect
    if (!song || !song.id) {
      return res.status(400).json({ message: "Song missing" });
    }

    const exists = user.favourites.find((fav) => fav.id === song.id);

    if (exists) {
      user.favourites = user.favourites.filter((fav) => fav.id !== song.id);
    } else {
      user.favourites.push(song);
    }

    await user.save();

    res.status(200).json(user.favourites);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Favourite failed" });
  }
};

export { getSongs, getPlaylistByTag, toggleFavourite };
