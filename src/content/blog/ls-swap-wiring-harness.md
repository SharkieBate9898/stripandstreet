---
title: "LS Swap Wiring Harness: Factory vs Standalone vs Holley (Costs)"
description: "Rework the factory harness, buy a standalone or go Holley Terminator X? What each LS swap wiring option costs, plus 24x vs 58x and drive-by-wire explained."
pubDate: 2026-12-13
category: builds
tags: [ls-swap, wiring, engine-swap, efi, holley, budget, chevrolet]
keyword: "ls swap wiring harness"
heroImage: "https://images.unsplash.com/photo-1632733711679-529326f6db12?w=1600&q=80&auto=format&fit=crop"
heroAlt: "A mechanic working on a car's electronics under the hood"
heroCredit: "Maxim Hopman"
heroCreditUrl: "https://unsplash.com/photos/a-man-is-working-on-a-cars-engine-s4d_ESS0ylA"
faq:
  - q: "What is the cheapest way to wire an LS swap?"
    a: "Reworking the donor truck's factory harness and keeping its factory computer. Doing it yourself costs little more than time, and Street Muscle puts a professional rework of a truck harness at about $200 to $250. Either way the computer still needs the anti-theft (VATS) turned off and usually a tune for the swap."
  - q: "Do I need a 24x or 58x harness?"
    a: "It depends on the engine. Gen III engines (LS1, LS6, and the 4.8, 5.3 and 6.0 truck engines through 2006) are 24x. Gen IV engines (LS2, LS3, L92 and 2007-and-later truck engines) are 58x. A harness or computer for one won't run the other without a conversion, so check before you order."
  - q: "Does a standalone LS harness work with the factory computer?"
    a: "Yes. Standalone harnesses like PSI's are built to plug into the factory GM computer, but that computer has to have its VATS anti-theft turned off or the engine won't start. Programming may also be needed to stop codes for emissions parts you've removed."
  - q: "Is the Holley Terminator X worth it for an LS swap?"
    a: "It's worth it if you want to tune the engine yourself and need a wideband O2 sensor anyway. The basic Terminator X for 24x truck engines doesn't control drive-by-wire throttles or automatic transmissions, though. For those you need a Terminator X Max, which costs more."
  - q: "How much does an LS swap wiring harness cost?"
    a: "As of December 2026, a standalone harness for a 24x LS runs about $409 to $755 depending on brand and throttle type, a Holley Terminator X for 24x truck engines starts around $1,300 to $1,600, and Terminator X Max kits with transmission control are about $2,000 to $2,200. Reworking your factory harness costs the least."
---

Wiring is the part of an LS swap that scares people the most, and it's also where budgets quietly double. The engine might cost a few hundred bucks at a pick-and-pull. Getting it to start, idle and shift in a car it was never meant for can cost more than the engine did.

In our [LS swap cost breakdown](/ls-swap-cost/), wiring and engine management is line item 2, and it's one of the biggest decisions in the whole build. This guide goes deeper. There are three main routes: rework the factory harness, buy a standalone harness for the factory computer, or switch to an aftermarket ECU like the Holley Terminator X. We'll cover what each one costs, what it doesn't include, and the two details (24x vs 58x and drive-by-wire vs cable) that decide which parts you can even order.

All prices are as of December 2026 from current retailer listings unless we say otherwise.

## The short answer

| Route | What it costs (as of Dec 2026) | Best for |
|---|---|---|
| Rework the factory harness yourself | Mostly your time | Patient DIYers on the tightest budget |
| Send the factory harness out for rework | About $200–$250 (Street Muscle) | Budget builds where you don't trust your soldering |
| Standalone harness for the factory computer | About $409–$755 | Most street swaps that keep the factory PCM |
| Holley Terminator X (24x truck engines) | About $1,304–$1,600 | Manual or cable-throttle cars, people who want to tune |
| Holley Terminator X Max (with transmission control) | About $2,000–$2,200 | Drive-by-wire, automatic, or both, with self-tuning |

Every route except the Holley ones still needs the factory computer set up for the swap, so budget for that too.

## First: know what you're wiring

Before you buy anything, you need to answer three questions about your engine and transmission. Order the wrong combination and the engine may crank but never fire.

### 24x vs 58x

The crankshaft has a toothed reluctor wheel that tells the computer where the engine is in its rotation. GM used two versions.

| | 24x | 58x |
|---|---|---|
| Generation | Gen III | Gen IV |
| Common engines | LS1, LS6, LQ4, LQ9, 4.8/5.3/6.0 trucks through 2006 | LS2, LS3, LS7, L76, L92, 2007-and-later trucks |
| Cam sensor location | Rear of the block, where a distributor would sit | Front timing cover |
| Typical factory computer | P01 or P59 | E38, E67 or similar |

That table comes from PSI Conversion's May 2026 guide to the two systems. PSI's quick ID tip: the crank sensor sits right above the starter, and a black connector means 24x while a gray connector means 58x.

The two aren't interchangeable. PSI says a 24x harness on a 58x engine will crank and never fire. If you want to mix them, Lingenfelter makes a box that lets a 24x computer read a 58x signal, and going the other way usually means swapping the reluctor wheel and timing parts. There's no horsepower difference between the two, so this is purely about matching parts. It's also one of the first things to check when you're choosing a donor engine, which is why it comes up in our [5.3 vs 6.0 guide](/5-3-vs-6-0-ls/).

### Drive-by-wire vs cable throttle

Older LS engines (and plenty of trucks) used a cable throttle with an idle air control valve. Later ones use an electronic throttle body and a pedal sensor, known as drive-by-wire. Harnesses and computers are sold for one or the other, and the price difference can be big once you add a pedal and throttle body harness.

If your junkyard engine came with a drive-by-wire throttle body and you want a cable throttle (or the other way around), decide that now. It changes which harness and computer you buy.

### Which transmission

A 24x factory computer runs the engine and a 4L60E or 4L80E automatic from the same box. Many standalone harnesses come in versions for a specific automatic, for a manual, or for an older non-electronic automatic. On the Holley side, the basic Terminator X doesn't control a transmission at all.

## Route 1: Rework the factory harness

The donor truck's engine harness already has every connector your engine needs. The catch is that it also has wires for everything else in that truck: body control, gauges, emissions equipment and more. Reworking it means stripping it down to what a swap needs and adding the few connections your car has to supply.

Street Muscle's guide to budget harness options calls downloading a schematic and modifying the factory harness yourself the most cost-effective option, with a warning that it can turn into a rat's nest if you're not organized. Circuits people often delete include the oil level sensor, EVAP, the rear (post-catalyst) O2 sensors and, if you're running a manual or an older automatic, the transmission wiring.

What a working swap harness has to have, according to the same article: a power source, good grounds, a switched key source, and outputs for the cooling fans, fuel pump and tach.

**If you'd rather not do it yourself,** you can send the harness to someone who reworks them. Street Muscle puts that at about $200 to $250 from a reputable source and warns about fly-by-night eBay operations. Custom-built harnesses run $350 to $1,000 in the same article, depending on the loom, turnaround and options. The author paid around $450 shipped for his.

**Pros:** cheapest, uses parts you already have, and the computer matches the harness.
**Cons:** a long evening (or several) with a schematic, a soldering iron and heat shrink. One bad splice can mean a no-start that's hard to trace.

## Route 2: A standalone harness for the factory computer

This is the route most first-time swappers take. A standalone harness is a new, swap-specific harness built to plug into the factory GM computer, with only the circuits a swap needs and a small fuse and relay block.

Here's what a few current options cost:

| Harness | Throttle | Transmission | Price (as of Dec 2026) |
|---|---|---|---|
| [JEGS 555-10414 engine swap harness](#affiliate) (24x, EV1 injectors) | Cable | 4L60E / 4L80E | $408.99 (regular $444.39), JEGS |
| [PSI Gen 3 LS standalone harness, 24X DBC, 4L60E](#affiliate) | Cable | 4L60E | $725, ICT Billet |
| [PSI Gen 3 LS standalone harness, 24X DBW, 4L60E](#affiliate) | Drive-by-wire | 4L60E | $755, ICT Billet |
| [PSI Gen 4 LS standalone harness, 58X DBW, 4L60E](#affiliate) | Drive-by-wire | 4L60E | $835, ICT Billet |

Painless also makes Gen III LS swap harnesses. Quadratec lists the Jeep version at $599.99 for a cable throttle and $735.99 for drive-by-wire, with an 8 to 10 hour install it rates as advanced.

### What a standalone harness doesn't include

Read the listings closely, because the harness alone isn't the whole bill:

- **The computer setup.** JEGS says all Vortec truck engines need the VATS anti-theft removed from the computer or the engine won't start, and that programming may be needed to avoid trouble codes for missing emissions equipment like EGR and the air pump. PSI's listings say the same about VATS and offer the service.
- **Coil harnesses and fan relays.** ICT Billet's PSI listings note that coil harnesses and fan relays are sold separately.
- **Brake switch wiring for the automatic.** JEGS warns that a 4L60E or 4L80E needs a two-position brake switch for torque converter lockup, and wiring it wrong can keep the converter from unlocking.
- **A/C idle-up.** EngineLabs' install of a standalone harness notes that the factory computer needs an A/C high-pressure signal to bump idle and run the fan, so plan a pressure sensor if you're keeping air conditioning.

### What you'll connect to the car

Once the harness is on the engine, a typical standalone only needs a handful of connections to the car. In EngineLabs' install, those were switched ignition power and the fuel pump in one bundle, the electric fans in a second, and the tach, speedometer, check engine light and transmission brake switch in a third. That short list is the whole appeal: you're not merging two complete wiring systems.

## Route 3: An aftermarket ECU (Holley Terminator X)

The Holley Terminator X replaces the factory computer entirely. It comes with its own ECU, main engine harness, injector harness, power harness and a Bosch LSU 4.9 wideband O2 sensor. You tune it yourself with a touchscreen or a laptop instead of paying someone to tune a factory computer.

| Holley kit | Engine | Throttle / transmission | Price (as of Dec 2026) |
|---|---|---|---|
| [Terminator X 550-904T](#affiliate) (laptop tuning, no handheld) | 24x truck 4.8/5.3/6.0 | Cable only, no transmission control | $1,303.95 (regular $1,449.95), Holley |
| [Terminator X 550-904](#affiliate) (with 3.5-inch touchscreen) | 24x truck 4.8/5.3/6.0 | Cable only, no transmission control | $1,438.95 on sale (advertised $1,599.95), Holley |
| [Terminator X Max 550-916](#affiliate) | Gen III, EV1 injectors | Cable, 4L60E / 4L80E control | $2,000, ICT Billet |
| [Terminator X Max 550-928](#affiliate) | Gen IV, EV6 injectors | Drive-by-wire, 4L60E / 4L80E control | $2,200, ICT Billet |

The big gotcha is in the fine print of the base kit. Holley's own spec table for the 550-904 lists drive-by-wire as "No" and transmission as "None." That's fine for a manual with a cable throttle body. If you've got a drive-by-wire throttle body and a 4L60E, you're shopping for a Terminator X Max (Holley's 550-927 is the 24x truck version with drive-by-wire and transmission control) or a separate transmission controller.

Also note what Holley doesn't include: the base kits leave out injectors, the throttle position sensor, the IAC, the fuel pump and the intake. A junkyard engine usually supplies most of those, but check before you assume.

**Pros:** no VATS headaches, a wideband included, and you can tune it yourself as the build changes.
**Cons:** the most expensive route, and you're the tuner now. Holley's listing also says the system is legal only on vehicles that aren't emissions-controlled.

## Which route should you pick?

- **Tight budget, you like wiring:** rework the factory harness and keep the factory computer. It's the cheapest way to a running engine if you take your time.
- **First swap, stock-ish engine, automatic:** a standalone harness for the factory computer is the sweet spot. You keep GM's proven engine and transmission control, and you're connecting a few wires to the car instead of hundreds.
- **Manual transmission, cable throttle, plans for more power:** the Terminator X makes a lot of sense. The base kit covers exactly that setup, and you can retune when you add a cam or boost.
- **Drive-by-wire plus an automatic, and you want to tune yourself:** budget for a Terminator X Max. Don't buy the base kit hoping to make it work.

Whichever you choose, settle the 24x vs 58x question and the throttle type before you spend a dollar.

## Wiring costs, added up

These are our own totals from the prices above, before coil harnesses, relays, a VATS delete or a tune.

| Setup | Rough cost (our estimate, Dec 2026) |
|---|---|
| DIY rework of the factory harness | Time, plus wire, connectors and heat shrink |
| Professional rework of the factory harness | About $200–$250 |
| Standalone harness, cable throttle | About $409–$725 |
| Standalone harness, drive-by-wire | About $755–$835 |
| Terminator X, 24x truck engine | About $1,304–$1,600 |
| Terminator X Max with transmission control | About $2,000–$2,200 |

Compared with a junkyard engine, those numbers are why we tell people to price the wiring first. To see where wiring fits next to mounts, fuel, cooling and the driveshaft, head back to our full [LS swap cost guide](/ls-swap-cost/). If you're still picking the car to put it in, our [best project cars for beginners](/best-project-cars-for-beginners/) guide is a good place to start.
