export interface Movie {
  id: number
  title: string
  poster_path: string | null
  vote_average: number
  release_date?: string
}

export interface TV {
  id: number
  name: string
  poster_path: string | null
  vote_average: number
  first_air_date?: string
}

export interface Person {
  id: number
  name: string
  profile_path: string | null
  known_for_department?: string
}
