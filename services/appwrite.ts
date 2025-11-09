// track the searches made by the user

import { Client, ID, Query, TablesDB } from "react-native-appwrite";

const DATABASE_ID = process.env.EXPO_PUBLIC_APPWRITE_DATABASE_ID!;
const client = new Client()
  .setEndpoint(process.env.EXPO_PUBLIC_APPWRITE_ENDPOINT!)
  .setProject(process.env.EXPO_PUBLIC_APPWRITE_PROJECT_ID!);

const tables = new TablesDB(client);
const TABLE_ID = "metrics";
const DEFAULT_POSTER_URL =
  "https://via.placeholder.com/500x750.png?text=No+Image";

export const updateSearchCount = async (query: string, movie: Movie) => {
  try {
    const normalizedQuery = query.trim();
    if (!normalizedQuery) return;

    const posterUrl = movie.poster_path
      ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
      : DEFAULT_POSTER_URL;

    const baseData = {
      searchTerm: normalizedQuery,
      movie_id: movie.id,
      title: movie.title,
      poster_url: posterUrl,
    };

    const result = await tables.listRows({
      databaseId: DATABASE_ID,
      tableId: TABLE_ID,
      queries: [Query.equal("searchTerm", normalizedQuery)],
    });

    if (result.rows.length > 0) {
      const existingRow = result.rows[0] as { $id: string; count?: number };
      await tables.updateRow({
        databaseId: DATABASE_ID,
        tableId: TABLE_ID,
        rowId: existingRow.$id,
        data: {
          ...baseData,
          count: (existingRow.count ?? 0) + 1,
        },
      });
    } else {
      await tables.createRow({
        databaseId: DATABASE_ID,
        tableId: TABLE_ID,
        rowId: ID.unique(),
        data: {
          ...baseData,
          count: 1,
        },
      });
    }
  } catch (error) {
    console.error("Error updating search count:", error);
    throw error;
  }
};

export const getTrendingMovies = async (): Promise<
  TrendingMovie[] | undefined
> => {
  try {
    const result = await tables.listRows({
      databaseId: DATABASE_ID,
      tableId: TABLE_ID,
      queries: [Query.limit(5), Query.orderDesc("count")],
    });
    return result.rows as unknown as TrendingMovie[];
  } catch (error) {
    console.error("Error getting trending movies:", error);
    throw error;
  }
};
