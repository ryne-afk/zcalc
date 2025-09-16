document.addEventListener('DOMContentLoaded', function () {
	// Helpers
	function $(id) { return document.getElementById(id); }

	// Elements
	var zeal = $('rc_zeal');
	var mode = $('rc_mode');
	var pct = $('rc_pct');
	var out = $('rc_result');
	var det = $('rc_detail');
	var pctBox = $('rc_pct_box');
	var mPct = $('rc_m_pct');
	var mGo = $('rc_m_go');

	// Format dollars with 2 decimals (ASCII only)
	function fmt(n) {
		if (isFinite(n)) {
			return '$' + Number(n).toFixed(2);
		} else {
			return '-';
		}
	}

	function updateMethodUI() {
		if (pctBox) {
			if (mPct && mPct.checked) {
				pctBox.style.display = 'flex';
			} else {
				pctBox.style.display = 'none';
			}
		}
	}

	function calc() {
		var z = parseFloat(zeal.value);
		var m = parseFloat(mode.value);

		if (isNaN(z) || isNaN(m)) {
			out.textContent = 'New rate: -';
			det.textContent = 'Please enter valid numbers for Zeal and Mode.';
			return;
		}

		var newRate;
		var details;

		if (mPct && mPct.checked) {
			var p = Math.min(100, Math.max(0, parseFloat(pct.value))) / 100;
			var gap = m - z;
			var add = gap * p;
			newRate = z + add;
			details = 'Percent of gap: Gap = ' + fmt(gap) + ' | Add ' + (p * 100).toFixed(0) + '% = ' + fmt(add) + ' | Result = ' + fmt(newRate);
		} else {
			var a = m * 0.80; // Mode - 20%
			var b = z * 1.10; // Zeal + 10%
			newRate = Math.max(a, b);
			var picked = (newRate === a) ? 'Mode - 20%' : 'Zeal + 10%';
			details = 'Greater of: ' + fmt(a) + ' (Mode - 20%) vs ' + fmt(b) + ' (Zeal + 10%). Chosen = ' + picked + ' = ' + fmt(newRate);
		}

		out.textContent = 'New rate: ' + fmt(newRate);
		det.textContent = details;
	}

	// Handlers declared once (avoid no-loop-func)
	function handleInput() {
		updateMethodUI();
		calc();
	}
	function handleToggle() {
		updateMethodUI();
		calc();
	}

	// Buttons
	var calcBtn = $('rc_calc');
	var clearBtn = $('rc_clear');
	var btn50 = $('rc_btn50');
	var btn75 = $('rc_btn75');

	if (calcBtn) {
		calcBtn.addEventListener('click', calc);
	}
	if (clearBtn) {
		clearBtn.addEventListener('click', function () {
			zeal.value = '';
			mode.value = '';
			pct.value = 75;
			if (mPct) { mPct.checked = true; }
			updateMethodUI();
			out.textContent = 'New rate: -';
			det.textContent = 'Enter prices and click Calculate.';
		});
	}
	if (btn50) {
		btn50.addEventListener('click', function () {
			pct.value = 50;
			calc();
		});
	}
	if (btn75) {
		btn75.addEventListener('click', function () {
			pct.value = 75;
			calc();
		});
	}

	// Inputs and toggles
	var inputs = [zeal, mode, pct];
	for (var i = 0; i < inputs.length; i++) {
		if (inputs[i]) {
			inputs[i].addEventListener('input', handleInput);
		}
	}
	var toggles = [mPct, mGo];
	for (var j = 0; j < toggles.length; j++) {
		if (toggles[j]) {
			toggles[j].addEventListener('change', handleToggle);
		}
	}

	updateMethodUI();
});