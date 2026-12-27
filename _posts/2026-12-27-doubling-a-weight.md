---
{
  "title": "Two ways to double a weight",
  "subtitle": "What happens to the gradient when the forward passes agree?",
  "description": "Both neurons predict 12. One has a gradient of 3 and the other has a gradient of 6. How far apart will they be after one step of SGD?",
  "date": "2026-12-27",
  "publishedAt": "2026-12-27T13:00:00-08:00",
  "slug": "doubling-a-weight",
  "tags": ["Machine learning", "Optimization", "Interactive"],
  "preview": "/assets/doubling/preview.svg",
  "preview_alt": "Two lines meet at an output of 12. Changing the stored weight gives a slope of 3. Multiplying inside the model gives a slope of 6."
}
---

<link rel="stylesheet" href="/assets/doubling/weight.css">

Take a single ReLU neuron with input 3 and weight 2. I double the weight. The output goes from 6 to 12. What happens to the gradient of the output with respect to the weight?

Here are two ways to do it in PyTorch. I store the doubled weight in <i>a</i>. For <i>b</i>, I keep the original weight and multiply it by two in the forward pass.

```python
from torch import relu, tensor

a = tensor(4.0, requires_grad=True)
b = tensor(2.0, requires_grad=True)

relu(a * 3).backward()
relu((2 * b) * 3).backward()

print(a.grad.item())  # 3.0
print(b.grad.item())  # 6.0
```

These are two parameterizations of the same function. Both neurons compute ReLU(4<i>x</i>) for **every input** <i>x</i>. Even their derivatives with respect to the input agree. At <i>x</i> = 3, both are 4.

So where did 3 and 6 come from?

## Which number gets the extra 0.01?

Hold the input fixed at 3. Add 0.01 to the number the optimizer gets to change.

- **Stored weight.** Moving <i>a</i> from 4 to 4.01 takes the output from 12 to **12.03**.
- **In the forward pass.** Moving <i>b</i> from 2 to 2.01 takes the effective weight from 4 to 4.02. The output reaches **12.06**.

Divide each change in output by 0.01 and you get 3 and 6. In the second version, nudging the parameter by 0.01 changes the weight the neuron sees by 0.02.

Try changing the multiplier below. At the center of the plot, both models make the same prediction. The slopes there tell you how each one will respond to a small change in its own parameter.

<figure class="weight-plot" id="weight-plot">
<div class="weight-demo" hidden>
<div class="weight-controls">
<fieldset><legend class="visually-hidden">Transformation</legend>
<label><input type="radio" name="transform" value="relu" checked><span>ReLU</span></label>
<label><input type="radio" name="transform" value="l2"><span>L₂ normalization</span></label>
<label><input type="radio" name="transform" value="ln"><span>LayerNorm</span></label>
</fieldset>
<label class="weight-scale" for="weight-factor">Multiplier <input id="weight-factor" type="range" min="1" max="4" step="0.1" value="2"><span data-value="scale">2×</span></label>
</div>
<div class="weight-values" aria-live="polite" aria-atomic="true">
<div><span>Shared output</span><strong data-value="output"></strong></div>
<div class="weight-a"><span>Slope for <i>a</i></span><strong data-value="stored"></strong></div>
<div class="weight-b"><span>Slope for <i>b</i></span><strong data-value="forward"></strong></div>
</div>
<svg role="img" aria-label="Output as a function of a change to the first stored weight"></svg>
<div class="weight-note" data-value="note"></div>
</div>
<img class="weight-fallback" src="/assets/doubling/preview.svg" width="600" height="375" alt="For ReLU, the two outputs meet at 12. Their slopes are 3 for the stored weight and 6 for multiplication during the forward pass.">
<figcaption>For normalization I use a column of three weights (2, 1, 0) and the same input, 3. The multiplier scales all three weights. The horizontal axis varies just the first trainable weight. The vertical axis shows the first output. LayerNorm uses unit gain, zero bias and ε = 0.</figcaption>
</figure>
<script defer src="/assets/doubling/weight.js"></script>

## The extra factor of two

Let <i>f</i> take the effective weight as its argument. It can return one output of a network or the loss on a fixed example. Call the original weight <i>w</i> and the multiplier <i>c</i>.

<div class="weight-rule" role="group" aria-label="The chain rule for the two parameters">
<div><span>Store <i>a</i> = <i>cw</i></span><span><i>A</i>(<i>a</i>) = <i>f</i>(<i>a</i>)</span><span><i>A</i>′(<i>cw</i>) = <i>f</i>′(<i>cw</i>)</span></div>
<div><span>Keep <i>b</i> = <i>w</i></span><span><i>B</i>(<i>b</i>) = <i>f</i>(<i>cb</i>)</span><span><i>B</i>′(<i>w</i>) = <b><i>c</i></b> <i>f</i>′(<i>cw</i>)</span></div>
</div>

Both derivatives use the slope of <i>f</i> at the same point, <i>cw</i>. The chain rule supplies the extra <i>c</i> when we differentiate <i>cb</i> with respect to <i>b</i>. This works for any differentiable <i>f</i>.

So far I’ve compared the two models *after* doubling. **How does each gradient compare with the one I started with?** That depends on <i>f</i>. For an active ReLU, doubling the weight keeps me on the same straight line. The derivative with respect to <i>a</i> stays at 3. The derivative with respect to <i>b</i> doubles to 6.

## Why normalization cancels the multiplier

When I worked out L₂ normalization on paper, I drew two columns. In both I wrote ∂<i>y</i>/∂<i>z</i> for the derivative of the normalization step. I’d left out *where* I was evaluating that derivative. Before doubling, the input was <i>z</i> = <i>Wx</i>. After doubling, it was 2<i>z</i>.

Take a nonzero vector <i>z</i> and divide it by its length. Doubling a vector leaves its direction alone.

<div class="weight-eq"><i>N</i>(2<i>z</i>) = 2<i>z</i> / ‖2<i>z</i>‖ = <i>N</i>(<i>z</i>)</div>

Differentiate both sides with respect to <i>z</i>. Writing <i>J</i> for the Jacobian of <i>N</i> gives

<div class="weight-eq">2<i>J</i>(2<i>z</i>) = <i>J</i>(<i>z</i>)</div>

The derivative at twice the length is half as large. Picture pushing the tip of an arrow sideways by a millimeter. Double the arrow’s length and the same push turns it through roughly half the angle.

Here’s how the derivative of the layer output with respect to its trainable weights changes relative to the original model. I’m doubling the entire matrix <i>W</i> in <i>Wx</i>, with no additive bias.

<div class="weight-results">
<table>
<thead><tr><th scope="col">Layer</th><th scope="col">Store 2<i>W</i></th><th scope="col">Compute 2<i>W</i><br>in the forward pass</th></tr></thead>
<tbody>
<tr><th scope="row">Active ReLU</th><td>1×</td><td>2×</td></tr>
<tr><th scope="row">L₂ normalization</th><td>½×</td><td>1×</td></tr>
<tr><th scope="row">LayerNorm, ε = 0</th><td>½×</td><td>1×</td></tr>
</tbody>
</table>
</div>

For both normalization layers, the factor of two from the forward pass cancels the half from the Jacobian. [Try LayerNorm in the plot](#weight-plot) and move the multiplier. The dashed curve stays put.

LayerNorm first centers the vector by subtracting its mean. Doubling the input doubles both the centered vector and its standard deviation. This cancellation is exact when the whole input scales together, the variance is nonzero and ε is zero. With the usual ε inside the square root, doubling the input is equivalent to replacing ε with ε/4. The approximation is good when the variance is large compared with ε.

## One step later

Back to the two neurons that predicted 12. Suppose the target is 11 and the loss is ½(<i>y</i> − 11)². The derivative of the loss with respect to the prediction is 1 here, so the loss gradients happen to equal the slopes we just computed.

Take one step of stochastic gradient descent (SGD) with a learning rate of 0.01 and no momentum or weight decay.

<div class="weight-results">
<table>
<thead><tr><th scope="col">What changed?</th><th scope="col">Stored</th><th scope="col">In forward pass</th></tr></thead>
<tbody>
<tr><th scope="row">Trainable weight</th><td>4 → 3.97</td><td>2 → 1.94</td></tr>
<tr><th scope="row">Effective weight</th><td>4 → 3.97</td><td>4 → 3.88</td></tr>
<tr><th scope="row">Prediction</th><td>12 → 11.91</td><td>12 → 11.64</td></tr>
</tbody>
</table>
</div>

The second prediction moved **four times as far**. The gradient doubled, so SGD took twice as large a step in <i>b</i>. Each unit of that step then counted twice in the effective weight, 2<i>b</i>.

To keep the two models in sync under plain SGD on the same examples, I’d divide the second learning rate by the square of the multiplier. Here that means **0.01 / 2² = 0.0025**. Both neurons would then predict 11.91 after the first step.
