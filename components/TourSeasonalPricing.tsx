import React from "react"
import { Calendar, DollarSign, Users, ShieldCheck, Sparkles, AlertCircle } from "lucide-react"

interface RateCardItem {
  id: string
  season: string
  validFrom: string | Date
  validTo: string | Date
  basedOn2: number
  basedOn3?: number | null
  basedOn4: number
  basedOn5?: number | null
  basedOn6: number
  basedOn8?: number | null
  basedOn10?: number | null
  basedOn12?: number | null
  currency: string
  markupPercent: number
  includes?: string | null
  excludes?: string | null
  notes?: string | null
}

interface TourSeasonalPricingProps {
  tourTitle?: string
  rateCards?: RateCardItem[]
}

const SEASON_STYLE: Record<string, { label: string; className: string }> = {
  LOW: { label: 'LOW', className: 'bg-emerald-100 text-emerald-800' },
  MID: { label: 'MID', className: 'bg-amber-100 text-amber-800' },
  PEAK: { label: 'PEAK', className: 'bg-orange-100 text-orange-800' },
  HIGH: { label: 'HIGH', className: 'bg-rose-100 text-rose-800' },
}

function seasonStyle(season: string) {
  return SEASON_STYLE[season.toUpperCase()] ?? { label: season.toUpperCase(), className: 'bg-gray-100 text-gray-800' }
}

export function TourSeasonalPricing({ tourTitle, rateCards = [] }: TourSeasonalPricingProps) {
  if (!rateCards || rateCards.length === 0) {
    return (
      <div className="rounded-xl border border-orange-200 bg-gradient-to-br from-orange-50/50 to-white p-6 shadow-sm my-8">
        <div className="flex items-center gap-3 mb-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-orange-100 text-orange-600">
            <Sparkles className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-orange-900">Seasonal Pricing & Group Rates</h3>
            <p className="text-sm text-orange-700">Transparent per-person sharing rates (USD)</p>
          </div>
        </div>
        <div className="flex items-center gap-2 p-4 bg-white rounded-lg border border-orange-100 text-orange-800 text-sm">
          <AlertCircle className="h-5 w-5 flex-shrink-0 text-orange-600" />
          <span>Detailed seasonal rate cards for {tourTitle || 'this tour'} are currently being updated or require direct confirmation. Please contact our team for a custom quote.</span>
        </div>
      </div>
    )
  }

  return (
    <div className="rounded-xl border border-orange-200 bg-gradient-to-br from-orange-50/50 to-white p-6 shadow-sm my-8">
      <div className="flex items-center gap-3 mb-4">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-orange-100 text-orange-600">
          <Sparkles className="h-5 w-5" />
        </div>
        <div>
          <h3 className="text-xl font-bold text-orange-900">Seasonal Pricing & Group Rates</h3>
          <p className="text-sm text-orange-700">Transparent per-person sharing pricing (USD)</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4 mt-6">
        {rateCards.map((rc) => {
          const seasonName = rc.season || 'MID'
          const currency = rc.currency || 'USD'
          const fromDate = rc.validFrom ? new Date(rc.validFrom).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) : ''
          const toDate = rc.validTo ? new Date(rc.validTo).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) : ''
          const { label, className: seasonClass } = seasonStyle(seasonName)

          const paxRows = [
            { label: '2 Travelers', value: rc.basedOn2 },
            { label: '3 Travelers', value: rc.basedOn3 },
            { label: '4 Travelers', value: rc.basedOn4 },
            { label: '5 Travelers', value: rc.basedOn5 },
            { label: '6 Travelers', value: rc.basedOn6 },
          ]

          return (
            <div key={rc.id} className="rounded-lg border border-orange-200 bg-white p-4 shadow-xs flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className={`inline-block px-2.5 py-1 rounded-full text-xs font-semibold ${seasonClass}`}>
                    {label} SEASON
                  </span>
                  {fromDate && toDate && (
                    <span className="text-[11px] text-gray-500 font-medium">
                      {fromDate} – {toDate}
                    </span>
                  )}
                </div>
                {rc.notes && (
                  <p className="text-xs text-gray-500 mb-3">{rc.notes}</p>
                )}

                <div className="space-y-1 text-sm mt-3">
                  {paxRows.map(({ label: paxLabel, value }) =>
                    value != null && value > 0 ? (
                      <div key={paxLabel} className="flex justify-between items-center py-1 border-b border-gray-100 last:border-b-0">
                        <span className="text-gray-600">{paxLabel}:</span>
                        <span className="font-bold text-orange-900">{currency} {value.toLocaleString()} /pp</span>
                      </div>
                    ) : (
                      <div key={paxLabel} className="flex justify-between items-center py-1 border-b border-gray-100 text-xs text-gray-400 last:border-b-0">
                        <span>{paxLabel}:</span>
                        <span>Requires Quote</span>
                      </div>
                    )
                  )}
                </div>
              </div>
            </div>
          )
        })}
      </div>

      <div className="mt-6 pt-4 border-t border-orange-200 flex flex-col sm:flex-row items-center justify-between text-xs text-orange-700 gap-2">
        <div className="flex items-center gap-1.5">
          <ShieldCheck className="h-4 w-4 text-green-600" />
          <span>Rates are per person sharing. Includes safari vehicle, professional guide, park fees & full board accommodation where specified.</span>
        </div>
        <div className="font-semibold">
          Pesapal Secure Checkout Available
        </div>
      </div>
    </div>
  )
}
