# Car

Status: exploring.

Combines the forces from each part of the car into how the whole car moves.

## Contains

- [tires](tires/tires.md): grip between the car and the road
- [aerodynamics](aerodynamics/aerodynamics.md): forces from the air
- [kinds](kinds/kinds.md): formula car and stock car
- [damage](damage/damage.md): smoke, fire and explosions

## Ideas so far

- Decided: every car is made of separate parts that can be swapped. They look simple and a bit blocky, see [cartoon kart](../../design/art-style/cartoon-kart/cartoon-kart.md).
- Parts can be changed in the game. Each part changes numbers the simulation uses, such as downforce, drag, weight and balance.
- Suspension and weight transfer: the nose dips under braking and the car leans in corners.
- Engine, gearbox, brakes and electric boost.

Suspension, engine and the rest get their own directories when we discuss them.

## In the game now

- The model is made of parts in their own places: body, nose, engine, rear wing, bumper and wheels
- The cars are 30% longer than at first. They drive the same
- Only the tires can be swapped so far

## Open questions

- Which parts can be changed in the [pit stop](../../race/pit-stop/pit-stop.md), besides tires and aerodynamics?

## Handling

Brakes are very strong: a light tap already slows the car a lot, and full brakes stop it from 200 km/h in under a second on a dry road. The wrong tires brake worse.

Lift off the gas to tighten a fast corner. Grass slows the kart but leaves enough grip to recover. Hard wall impacts cost more momentum.
