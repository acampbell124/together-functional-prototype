export interface Friend {
  name: string;
  relationship: string;
  phoneNumber?: string;
}

// The starting list of friends (same as the Figma prototype)
export const FRIENDS: Friend[] = [
  { name: 'Mary', relationship: 'sister' },
  { name: 'John', relationship: 'neighbour' },
];
