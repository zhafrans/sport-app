import { NextResponse } from 'next/server';

export async function GET() {
  const apiKey = process.env.SPORTS_API_KEY;
  
  if (!apiKey) {
    return NextResponse.json(
      { error: 'API key not configured' },
      { status: 500 }
    );
  }

  try {
    const url = `https://api.sportsrc.org/v2/?type=sports`;
    
    const response = await fetch(url, {
      headers: {
        'X-API-KEY': apiKey
      }
    });
    
    if (!response.ok) {
      throw new Error(`API request failed: ${response.status}`);
    }
    
    const data = await response.json();

    console.log("sport categories", data);
    
    return NextResponse.json({
      success: true,
      data: data,
      timestamp: new Date().toISOString()
    });
    
  } catch (error) {
    console.error('Sports categories API error:', error);
    return NextResponse.json(
      { 
        error: 'Failed to fetch sports categories',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}
