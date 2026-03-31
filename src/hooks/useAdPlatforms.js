import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'
import { PLATFORMS } from '../data/advertisingData'

export function useAdPlatforms() {
  const [platforms, setPlatforms] = useState(PLATFORMS)
  const [loading, setLoading]     = useState(true)

  useEffect(() => {
    supabase
      .from('ad_platforms')
      .select('*')
      .order('rank', { ascending: true })
      .then(({ data, error }) => {
        if (!error && data && data.length > 0) {
          const normalized = data.map(p => ({
            id:          p.id,
            name:        p.name,
            brandColor:  p.brand_color,
            spend:       p.spend,
            impressions: p.impressions,
            clicks:      p.clicks,
            ctr:         p.ctr,
            conversions: p.conversions,
            convRate:    p.conv_rate,
            costPerConv: p.cost_per_conversion,
            roas:        p.roas,
            sparkline:   p.sparkline,
            rank:        p.rank,
          }))
          setPlatforms(normalized)
        }
        setLoading(false)
      })
  }, [])

  return { platforms, loading }
}
