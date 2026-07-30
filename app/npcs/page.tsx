'use client'

import { useState, useEffect } from 'react';
import { getAges } from './actions';


const npcsPage = () => {
  const [ages, setAges] = useState<Record<string, string>[]>([]);

  useEffect(() => {
    (async () => {
      const data = await getAges();
      setAges(data);
    })()
  }, [])

  return (
    <div>
      Ages:
      {ages.map(ageEntry => (
        <div key={ageEntry.id}>{ageEntry.value}</div>
      ))}
    </div>
  )
}

export default npcsPage