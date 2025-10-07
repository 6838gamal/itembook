'use client';

import { useState } from 'react';
import { LayoutGrid, List, Map as MapIcon } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { ShopGrid } from '@/components/dashboard/buyer/shop-grid';
import { ShopList } from '@/components/dashboard/buyer/shop-list';
import { ShopMap } from '@/components/dashboard/buyer/shop-map';

type View = 'grid' | 'list' | 'map';

export default function ShopsPage() {
  const [view, setView] = useState<View>('grid');

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight font-headline">Shops</h1>
          <p className="text-muted-foreground">
            Browse and discover local shops.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant={view === 'grid' ? 'default' : 'outline'}
            size="icon"
            onClick={() => setView('grid')}
            aria-label="Grid View"
          >
            <LayoutGrid className="h-4 w-4" />
          </Button>
          <Button
            variant={view === 'list' ? 'default' : 'outline'}
            size="icon"
            onClick={() => setView('list')}
            aria-label="List View"
          >
            <List className="h-4 w-4" />
          </Button>
          <Button
            variant={view === 'map' ? 'default' : 'outline'}
            size="icon"
            onClick={() => setView('map')}
            aria-label="Map View"
          >
            <MapIcon className="h-4 w-4" />
          </Button>
        </div>
      </div>
      
      <div>
        {view === 'grid' && <ShopGrid />}
        {view === 'list' && <ShopList />}
        {view === 'map' && <ShopMap />}
      </div>
    </div>
  );
}
