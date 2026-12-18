// Project one strip at a time, back to front, in a 600 × 400 view box.
// The same sampler supplies the static illustration and the live Canvas.
export function surfaceRows(n: number) {
  const rows = [new Float32Array(3 * (n + 1)), new Float32Array(3 * (n + 1))];

  return function project(time: number, angle: number, ripples: boolean,
    paint: (back: Float32Array, front: Float32Array) => void) {
    // Swap grid axes every quarter turn so nearer strips occlude distant ones.
    const turn = Math.round(angle / (Math.PI / 2));
    const local = angle - turn * Math.PI / 2;
    const a = Math.cos(local), b = Math.sin(local);
    const c = Math.cos(turn * Math.PI / 2), d = Math.sin(turn * Math.PI / 2);
    const peak = .22 + .09 * Math.sin(time * .86);
    const ridge = .26 + .07 * Math.sin(time * .63);
    const high = 217 + 16 * Math.sin(time * 1.12);
    const low = 126 + 19 * Math.sin(time * .94);

    for (let j = 0; j <= n; j++) {
      const row = rows[j % 2];
      const y = 2 * j / n - 1;
      for (let i = 0; i <= n; i++) {
        const x = 2 * i / n - 1;
        const u = c * x + d * y, v = c * y - d * x;
        const depth = b * x + a * y;
        let z: number;
        if (ripples) {
          const radius = Math.sqrt((u - peak / 2) ** 2 + (v + ridge / 2) ** 2);
          z = (105 + 90 * Math.cos(10 * radius - time * 1.6)) * Math.exp(-2 * radius ** 2);
        } else {
          z = high * Math.exp(-5 * (u - peak) ** 2 - 7 * (v + ridge) ** 2)
            + low * Math.exp(-9 * (u + .57) ** 2 - 7 * (v - .28) ** 2)
            + 11 * Math.sin(u * 5 + v * 4 - time * 1.65);
        }
        row[3 * i] = 300 + (a * x - b * y) * 203;
        row[3 * i + 1] = 270 + depth * 80 - z * (1 + depth * .19);
        row[3 * i + 2] = z;
      }
      if (j) paint(rows[1 - j % 2], row);
    }
  };
}
