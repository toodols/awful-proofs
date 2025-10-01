type Zero = { type: "zero" };
type True = { type: "true" };
type Prop = True | Eq<any, any>;

type Succ<N extends Nat> = { type: "succ"; value: N };
type One = Succ<Zero>;
type Two = Succ<One>;
type Three = Succ<Two>;
type Four = Succ<Three>;

type Pred<N extends Nat> = { type: "pred"; value: N };

const sorry = <V>(): V => {
	throw "";
};
const axiom = sorry;

namespace Bool {
	export const triv: True = { type: "true" };
}

type Eq<A, B> = { type: "equal"; left: A; right: B };
type Apply<F, A> = F extends (x: A) => infer R ? R : never;
namespace Eq {
	export const refl = <V>(_v: V): Eq<V, V> => axiom();
	export const trans = <A, B, C>(eq1: Eq<A, B>, eq2: Eq<B, C>): Eq<A, C> =>
		axiom();
	export const symm = <A, B>(eq: Eq<A, B>): Eq<B, A> => axiom();

	// export const congrArg = <A, B, F>(
	// 	eq: Eq<A, B>,
	// 	f: F
	// ): Eq<Apply<F, A>, Apply<F, B>> => sorry();
}

type Nat = Succ<any> | Zero | Add<any, any>;
type Add<A, B> = { type: "add"; left: A; right: B };

namespace Nat {
	export const zero: Zero = { type: "zero" };
	export const succ = <N extends Nat>(n: N): Succ<N> => ({
		type: "succ",
		value: n,
	});

	export const one = succ(zero);
	export const two = succ(one);
	export const three = succ(two);
	export const four = succ(three);

	export const add = <A extends Nat, B extends Nat>(
		a: A,
		b: B
	): Add<A, B> => ({
		type: "add",
		left: a,
		right: b,
	});

	export const add_zero = <N extends Nat>(_n: N): Eq<Add<N, Zero>, N> =>
		axiom();
	export const add_succ = <A extends Nat, B extends Nat>(
		_n: A,
		_m: B
	): Eq<Add<A, Succ<B>>, Succ<Add<A, B>>> => axiom();
}

// practice
// 0 = 0
const zero_eq_zero: Eq<Zero, Zero> = Eq.refl(Nat.zero);
// 0 + 0 = 0
const zero_plus_zero_eq_zero: Eq<Add<Zero, Zero>, Zero> = Nat.add_zero(
	Nat.zero
);
// 1 + 0 = 1
const one_plus_zero_eq_one: Eq<
	Add<Succ<Zero>, Zero>,
	Succ<Zero>
> = Nat.add_zero(Nat.succ(Nat.zero));

// 0 + 0 + 0 = 0
const zero_plus_zero_plus_zero_eq_zero: Eq<
	Add<Add<Zero, Zero>, Zero>,
	Zero
> = Eq.trans(Nat.add_zero(Nat.add(Nat.zero, Nat.zero)), zero_plus_zero_eq_zero);

// const l1 = Nat.add_zero(Nat.zero);
// cosnt thm = Eq.congrArg(l1, Nat.succ);
