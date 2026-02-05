import { NextResponse } from 'next/server';

// Simple in-memory cache (in production, use Redis or similar)
let instagramCache = null;
let lastFetchTime = 0;
const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes in milliseconds

export async function GET(request) {
  try {
    // Check if we have cached data and it's still fresh
    const now = Date.now();
    if (instagramCache && (now - lastFetchTime) < CACHE_DURATION) {
      console.log('Returning cached Instagram data');
      return NextResponse.json(instagramCache);
    }

    // Get Instagram access token from environment variables
    const accessToken = process.env.INSTAGRAM_ACCESS_TOKEN;
    const accountId = process.env.INSTAGRAM_BUSINESS_ACCOUNT_ID;

    if (!accessToken) {
      console.error('Instagram access token not found in environment variables');

      // Return mock data if no access token is available
      const mockInstagramData = [
        {
          id: '1',
          permalink: 'https://www.instagram.com/p/...',
          media_url: '/instagram/post1.jpg', // Using local images as fallback
          caption: 'Security team on duty - keeping you safe 24/7',
          timestamp: new Date().toISOString(),
          like_count: Math.floor(Math.random() * 300) + 50,
          comments_count: Math.floor(Math.random() * 50) + 5,
        },
        {
          id: '2',
          permalink: 'https://www.instagram.com/p/...',
          media_url: '/instagram/post2.jpg',
          caption: 'Training our security dogs - excellence in every detail',
          timestamp: new Date(Date.now() - 86400000).toISOString(), // Yesterday
          like_count: Math.floor(Math.random() * 300) + 50,
          comments_count: Math.floor(Math.random() * 50) + 5,
        },
        {
          id: '3',
          permalink: 'https://www.instagram.com/p/...',
          media_url: '/instagram/post3.jpg',
          caption: 'Site inspection - ensuring the highest security standards',
          timestamp: new Date(Date.now() - 172800000).toISOString(), // Two days ago
          like_count: Math.floor(Math.random() * 300) + 50,
          comments_count: Math.floor(Math.random() * 50) + 5,
        },
        {
          id: '4',
          permalink: 'https://www.instagram.com/p/...',
          media_url: '/instagram/post4.jpg',
          caption: 'Team meeting - coordination is key to effective security',
          timestamp: new Date(Date.now() - 259200000).toISOString(), // Three days ago
          like_count: Math.floor(Math.random() * 300) + 50,
          comments_count: Math.floor(Math.random() * 50) + 5,
        },
        {
          id: '5',
          permalink: 'https://www.instagram.com/p/...',
          media_url: '/instagram/post5.jpg',
          caption: 'Patrol duties - vigilance at all times',
          timestamp: new Date(Date.now() - 345600000).toISOString(), // Four days ago
          like_count: Math.floor(Math.random() * 300) + 50,
          comments_count: Math.floor(Math.random() * 50) + 5,
        },
        {
          id: '6',
          permalink: 'https://www.instagram.com/p/...',
          media_url: '/instagram/post6.jpg',
          caption: 'Client appreciation - your trust motivates us',
          timestamp: new Date(Date.now() - 432000000).toISOString(), // Five days ago
          like_count: Math.floor(Math.random() * 300) + 50,
          comments_count: Math.floor(Math.random() * 50) + 5,
        },
      ];

      instagramCache = mockInstagramData;
      lastFetchTime = now;

      return NextResponse.json(mockInstagramData);
    }

    // Construct the API URL for fetching Instagram media
    // Using Instagram Graph API endpoint
    const apiUrl = `https://graph.instagram.com/me/media?fields=id,caption,media_type,media_url,permalink,timestamp,like_count,comments_count&access_token=${accessToken}&limit=6`;

    const response = await fetch(apiUrl);

    if (!response.ok) {
      throw new Error(`Instagram API request failed with status ${response.status}`);
    }

    const data = await response.json();

    // Transform the data to match our component expectations
    const instagramPosts = data.data.map(post => ({
      id: post.id,
      permalink: post.permalink,
      media_url: post.media_url,
      caption: post.caption || 'Check out this post!',
      timestamp: post.timestamp,
      like_count: post.like_count || 0,
      comments_count: post.comments_count || 0,
    }));

    // Update cache
    instagramCache = instagramPosts;
    lastFetchTime = now;

    console.log('Fetched fresh Instagram data');

    return NextResponse.json(instagramPosts);
  } catch (error) {
    console.error('Error fetching Instagram data:', error);

    // Return cached data if available, otherwise return mock data
    if (instagramCache) {
      console.log('Returning cached data due to error');
      return NextResponse.json(instagramCache);
    }

    // Return mock data as fallback
    const fallbackData = [
      {
        id: '1',
        permalink: 'https://www.instagram.com/p/...',
        media_url: '/instagram/post1.jpg',
        caption: 'Security team on duty - keeping you safe 24/7 (fallback)',
        timestamp: new Date().toISOString(),
        like_count: Math.floor(Math.random() * 100) + 10,
        comments_count: Math.floor(Math.random() * 20) + 2,
      },
      {
        id: '2',
        permalink: 'https://www.instagram.com/p/...',
        media_url: '/instagram/post2.jpg',
        caption: 'Training our security dogs - excellence in every detail (fallback)',
        timestamp: new Date(Date.now() - 86400000).toISOString(),
        like_count: Math.floor(Math.random() * 100) + 10,
        comments_count: Math.floor(Math.random() * 20) + 2,
      },
      {
        id: '3',
        permalink: 'https://www.instagram.com/p/...',
        media_url: '/instagram/post3.jpg',
        caption: 'Site inspection - ensuring the highest security standards (fallback)',
        timestamp: new Date(Date.now() - 172800000).toISOString(),
        like_count: Math.floor(Math.random() * 100) + 10,
        comments_count: Math.floor(Math.random() * 20) + 2,
      },
      {
        id: '4',
        permalink: 'https://www.instagram.com/p/...',
        media_url: '/instagram/post4.jpg',
        caption: 'Team meeting - coordination is key to effective security (fallback)',
        timestamp: new Date(Date.now() - 259200000).toISOString(),
        like_count: Math.floor(Math.random() * 100) + 10,
        comments_count: Math.floor(Math.random() * 20) + 2,
      },
      {
        id: '5',
        permalink: 'https://www.instagram.com/p/...',
        media_url: '/instagram/post5.jpg',
        caption: 'Patrol duties - vigilance at all times (fallback)',
        timestamp: new Date(Date.now() - 345600000).toISOString(),
        like_count: Math.floor(Math.random() * 100) + 10,
        comments_count: Math.floor(Math.random() * 20) + 2,
      },
      {
        id: '6',
        permalink: 'https://www.instagram.com/p/...',
        media_url: '/instagram/post6.jpg',
        caption: 'Client appreciation - your trust motivates us (fallback)',
        timestamp: new Date(Date.now() - 432000000).toISOString(),
        like_count: Math.floor(Math.random() * 100) + 10,
        comments_count: Math.floor(Math.random() * 20) + 2,
      },
    ];

    return NextResponse.json(fallbackData);
  }
}