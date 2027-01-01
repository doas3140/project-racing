# Aerodynamics

Status: exploring. Players choose parts in the [pit stop](../../../race/pit-stop/pit-stop.md), so the differences must be easy to feel.

Works out the forces the air puts on the car.

## Ideas so far

- Downforce grows with speed: fast corners can be taken flat out, slow ones slide.
- Drag limits top speed. A bigger rear wing gives more grip in corners but a lower top speed.
- Slipstream and disturbed air behind other cars.
- Inputs include speed, ride height, fitted parts and the car ahead.

## Known limit

Simulating the actual airflow around the car is not possible in real time at useful accuracy. We use a simplified model instead.

## Open questions

- Which parts affect the air: front wing, rear wing, floor, others?
- How does wind from the weather push the car?
