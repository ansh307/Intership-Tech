"use client"

import React, { useState } from 'react';
import axios from 'axios';
import { Button } from '@/components/ui/button';

export default function Home() {

  const [quote, setQuote] = useState({});

  const fetchRandomQuote = async () => {
    try {
      const response = await axios.get('https://zenquotes.io/api/random', 
      );
      const { q, a } = response.data[0];
      setQuote(q);
      console.log(q)
    } catch (error) {
      console.error(error);
    }
  };
  return (
    <div>
      <h1>Quote of the Day</h1>
      <Button onClick={fetchRandomQuote}>Get Random Quote</Button>
    </div>
  );
}


