# Driving physics

Status: exploring. Serves the [race](../race/race.md): fun, readable handling matters more than realism.

Works out what happens in the world each physics step. It does not draw anything.

The state of the [road](../conditions/road/road.md), its temperature and wetness, changes how the car drives.

## Contains

- [car](car/car.md): how a car behaves
- [crashing](crashing/crashing.md): ram the other car and spin it out
- [slipstream](slipstream/slipstream.md): faster behind another car
- [hills](hills/hills.md): up, down and jumps
- [driving help](driving-help/driving-help.md): a little help with steering, nothing else

## Ideas so far

- Runs on the CPU. The GPU is for what you see.
- Uses [physics](../physics/physics.md) for general things: car bodies, barriers, cars hitting each other, force formulas.
- Our own code here handles what makes a car feel like a car.
- Needs several physics steps per drawn frame. At 300 km/h a car moves about 1.4 m per frame at 60 fps.
- Live state is kept apart from the code that acts on it, so code can change while the game keeps its exact state.

## In the game now

- The car can slide, and grip depends on the tires, the road and the speed
- Top speed is a bit more than 250 km/h
- 120 small steps per second
- Cars can bump into each other and into the fence

## Open questions

- How much realism is still useful?
- How many cars at once?
