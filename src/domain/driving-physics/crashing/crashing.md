# Crashing

Status: in the game.

What happens when two cars hit each other. It uses the general collisions from [physics](../../physics/physics.md).

## In the game now

- Drive into the other car to push it away. The faster one wins
- From about 18 km/h difference it is a hard hit: the other car flies up, spins around once and cannot be steered for a bit more than a second
- When you drive into each other head-on, both spin
- A car that spins also flies to a side, so it often hits somebody else. That is how pile-ups start
- After a spin a car is safe for 2.5 seconds, so nobody gets hit again and again
- Every hard hit adds [damage](../car/damage/damage.md)
- Sparks fly, the camera shakes, and the attacker sees "Nice hit!"

## Ideas

- Parts that fly off the car
