// Pure dosing logic, kept apart from the UI so it can be unit tested.
function fmtMg(mg) {
    if (mg == null) return null
    const num = (n) => (Number.isInteger(n) ? String(n) : n.toFixed(1).replace(/\.0$/, ""))
    if (mg >= 1000) {
        const g = mg / 1000
        return `${Number.isInteger(g) ? g : g.toFixed(2).replace(/0$/, "")} g`
    }
    return `${num(mg)} mg`
}

export function computeDose(medicine, weightKg, ageMonths) {
    const d = medicine?.dosing
    if (!d) return { status: "none" }
    if (ageMonths == null || Number.isNaN(ageMonths)) return { status: "incomplete" }
    if (ageMonths < d.minAgeMonths) return { status: "too-young", minAgeMonths: d.minAgeMonths }
    if (d.maxAgeMonths != null && ageMonths > d.maxAgeMonths)
        return { status: "too-old", maxAgeMonths: d.maxAgeMonths, hint: d.overAgeHint }

    const band = d.bands.find((b) => {
        const inAge = ageMonths >= b.minMonths && (b.maxMonths == null || ageMonths < b.maxMonths)
        if (!inAge) return false
        if (b.maxWeightKg != null && weightKg != null) return weightKg < b.maxWeightKg
        if (b.minWeightKg != null && weightKg != null) return weightKg >= b.minWeightKg
        return true
    })
    if (!band) return { status: "no-band" }

    const weight = weightKg && weightKg > 0 ? weightKg : null

    if (d.basis === "weight") {
        const ml = weight ? Math.round(weight * d.mlPerKg) : null
        return {
            status: "ok",
            kind: "volume",
            band,
            doseText: ml ? `${ml} ml` : `${d.mlPerKg} ml per kg`,
            rangeText: band.mlRange ? `${band.mlRange[0]}-${band.mlRange[1]} ml for ${band.weightRange}` : null,
            frequency: `over ${d.overHours} hours`,
            maxDailyText: "Replace ongoing losses after each loose stool",
            maxDailyLabel: "Ongoing losses",
            notes: d.notes || [],
            source: d.source,
            sourceUrl: d.sourceUrl,
        }
    }

    const [doseMin, doseMax] = band.doseMg
    const doseText = doseMin === doseMax ? fmtMg(doseMin) : `${fmtMg(doseMin)} - ${fmtMg(doseMax)}`
    const dosesPerDay = band.dosesPerDay?.[1] ?? 1

    let maxDaily = doseMax * dosesPerDay
    if (d.maxPerKgPerDay && weight) maxDaily = Math.min(maxDaily, weight * d.maxPerKgPerDay)
    if (d.hardMaxPerDayMg) maxDaily = Math.min(maxDaily, d.hardMaxPerDayMg)

    const flags = []
    if (d.maxPerKgPerDay && weight && doseMax * dosesPerDay > weight * d.maxPerKgPerDay) {
        flags.push(`At ${weight} kg the ${d.maxPerKgPerDay} mg/kg daily ceiling limits the total to about ${fmtMg(weight * d.maxPerKgPerDay)} in 24 hours.`)
    }
    if (d.hardMaxPerDayMg && doseMax * dosesPerDay > d.hardMaxPerDayMg) {
        flags.push(`The maximum for this medicine is ${fmtMg(d.hardMaxPerDayMg)} in 24 hours.`)
    }

    return {
        status: "ok",
        kind: "dose",
        band,
        doseText,
        frequency: band.frequency,
        maxDailyText: fmtMg(maxDaily),
        maxDailyLabel: "Maximum in 24 hours",
        dosesPerDay,
        duration: d.duration || null,
        notes: d.notes || [],
        flags,
        source: d.source,
        sourceUrl: d.sourceUrl,
    }
}

