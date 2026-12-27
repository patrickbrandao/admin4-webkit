<?php
	// @title: Página de download
	// @description: Página completa no modelo do bloco Download do Cult UI: título animado, botões no estilo card, selo de versão e destaques com ícones Lucide.
	// @layout: full
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	// botoes de download (o restante da pagina e' HTML + CSS)
	ubuttons('pgdl_buttons', {
		style: 'card',
		align: 'center',
		menu: {
			macos:   { label: 'macOS',   subtitle: 'Apple Silicon &amp; Intel', icon: 'os:macos',   footer: 'Baixar' },
			windows: { label: 'Windows', subtitle: 'Windows 10+',               icon: 'os:windows', footer: 'Baixar' },
			linux:   { label: 'Linux',   subtitle: '.deb &amp; .AppImage',      icon: 'os:linux',   footer: 'Baixar' }
		},
		onclick: function(_nid, _bid, _obj){
			// num caso real: window.location = '/downloads/' + _bid;
			udialog('pgdl_dialog', {
				style: 'minui-light', type: 'info', clear: true, icon: 'download',
				title: 'Download para ' + _obj.label,
				text: 'Aqui a p&aacute;gina iniciaria o download do instalador.'
			});
		}
	});

	// icones dos destaques: mascara, para assumir a cor do texto
	var _icons = {pgdl_ic_perf: 'lu:cpu', pgdl_ic_offline: 'lu:globe', pgdl_ic_secure: 'lu:shield'};
	for(var _id in _icons) stdlib.getdom(_id).className = stdlib.icon_class(_icons[_id], 'lu', true);

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<style>
	.pgdl {
		--pgdl-ink: #0a0a0a;
		--pgdl-muted: #737373;
		--pgdl-line: #e5e5e5;
		--pgdl-accent: hsl(210, 60%, 50%);
		--pgdl-spring: cubic-bezier(0.34, 1.3, 0.64, 1);
		position: relative;
		overflow: hidden;
		padding: 80px 24px;
		background: #ffffff;
		color: var(--pgdl-ink);
		font-family: ui-sans-serif, system-ui, sans-serif;
		text-align: center;
		-webkit-font-smoothing: antialiased;
	}

	/* fundo: brilho central e malha de pontos */
	.pgdl::before,
	.pgdl::after {
		content: '';
		position: absolute;
		inset: 0;
		pointer-events: none;
	}
	.pgdl::before {
		opacity: 0.03;
		background: radial-gradient(60% 50% at 50% 35%, currentColor 0%, transparent 70%);
	}
	.pgdl::after {
		opacity: 0.4;
		background-image: radial-gradient(circle at 1px 1px, currentColor 0.5px, transparent 0);
		background-size: 32px 32px;
	}
	.pgdl_body {
		position: relative;
		z-index: 1;
		display: flex;
		flex-direction: column;
		align-items: center;
	}

	/* titulo e subtitulo */
	.pgdl h2,
	.pgdl h3 { margin: 0; color: inherit; }
	.pgdl h2 {
		font-size: 36px;
		font-weight: 600;
		line-height: 1.1;
		letter-spacing: -0.04em;
	}
	.pgdl h2 span { display: inline-block; }
	.pgdl_lead {
		max-width: 528px;
		margin: 20px 0 0 0;
		font-size: 18px;
		line-height: 1.625;
		color: rgba(10, 10, 10, 0.5);
		text-wrap: pretty;
	}

	/* botoes: 576px uteis + 4px de respiro do proprio componente em cada lado */
	.pgdl_buttons {
		width: 100%;
		max-width: 584px;
		margin-top: 36px;
	}

	/* selo de versao */
	.pgdl_meta {
		display: inline-flex;
		align-items: center;
		gap: 8px;
		margin-top: 20px;
		padding: 6px 16px;
		border-radius: 14px;
		box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.06), 0 1px 2px -1px rgba(0, 0, 0, 0.05);
		font-size: 12px;
		line-height: 16px;
		color: var(--pgdl-muted);
		font-variant-numeric: tabular-nums;
	}
	.pgdl_meta i { width: 1px; height: 12px; background: var(--pgdl-line); }
	.pgdl_meta b { font-weight: 500; color: rgba(10, 10, 10, 0.7); }
	.pgdl_meta b.pgdl_free { color: #009966; }

	/* destaques */
	.pgdl_features {
		display: grid;
		gap: 24px;
		box-sizing: border-box;
		width: 100%;
		max-width: 640px;
		margin-top: 64px;
		padding-top: 32px;
		border-top: 1px solid var(--pgdl-line);
	}
	.pgdl_feature_icon {
		display: flex;
		align-items: center;
		justify-content: center;
		width: 40px;
		height: 40px;
		margin: 0 auto 12px auto;
		border-radius: 10px;
		background: hsla(210, 60%, 50%, 0.12);
		color: var(--pgdl-accent);
		transition: transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
	}
	.pgdl_feature_icon:hover { transform: translateY(-2px); }
	.pgdl_feature_icon span { display: block; width: 20px; height: 20px; }
	.pgdl_feature h3 {
		font-size: 14px;
		font-weight: 500;
		line-height: 20px;
		letter-spacing: -0.35px;
	}
	.pgdl_feature p {
		margin: 4px 0 0 0;
		font-size: 12px;
		line-height: 19.5px;
		color: var(--pgdl-muted);
	}

	/* entrada em cascata: titulo por palavra, blocos, botoes e destaques */
	@keyframes pgdl_word { from { opacity: 0; transform: translateY(20px); filter: blur(8px); } }
	@keyframes pgdl_rise { from { opacity: 0; transform: translateY(16px); filter: blur(4px); } }
	@keyframes pgdl_pop  { from { opacity: 0; transform: translateY(12px) scale(0.95); } }
	.pgdl h2 span { animation: pgdl_word 0.5s cubic-bezier(0.25, 0.4, 0.25, 1) backwards; }
	.pgdl h2 span:nth-child(1) { animation-delay: 0.25s; }
	.pgdl h2 span:nth-child(2) { animation-delay: 0.33s; }
	.pgdl h2 span:nth-child(3) { animation-delay: 0.41s; }
	.pgdl h2 span:nth-child(4) { animation-delay: 0.49s; }
	.pgdl_lead { animation: pgdl_rise 0.5s var(--pgdl-spring) 0.25s backwards; }
	.pgdl_buttons button.ubutton_unit { animation: pgdl_pop 0.4s var(--pgdl-spring) 0.35s backwards; }
	.pgdl_buttons button.ubutton_unit:nth-child(2) { animation-delay: 0.43s; }
	.pgdl_buttons button.ubutton_unit:nth-child(3) { animation-delay: 0.51s; }
	.pgdl_meta { animation: pgdl_rise 0.5s var(--pgdl-spring) 0.45s backwards; }
	.pgdl_features { animation: pgdl_rise 0.5s var(--pgdl-spring) 0.55s backwards; }
	.pgdl_feature { animation: pgdl_rise 0.5s var(--pgdl-spring) 0.65s backwards; }
	.pgdl_feature:nth-child(2) { animation-delay: 0.75s; }
	.pgdl_feature:nth-child(3) { animation-delay: 0.85s; }
	@media (prefers-reduced-motion: reduce) {
		.pgdl * { animation: none !important; transition: none !important; }
	}

	/* telas estreitas: um cartao por linha */
	@media (max-width: 639px) {
		.pgdl_buttons .ubuttons_card { --ubc-width: 100%; }
	}
	@media (min-width: 640px) {
		.pgdl { padding: 112px 32px; }
		.pgdl h2 { font-size: 48px; line-height: 1; }
		.pgdl_lead { font-size: 20px; }
		.pgdl_features { grid-template-columns: repeat(3, minmax(0, 1fr)); }
	}
	@media (min-width: 768px) {
		.pgdl h2 { font-size: 60px; }
	}
	@media (min-width: 1024px) {
		.pgdl { padding: 144px 32px; }
	}
</style>

<div class="pgdl">
	<div class="pgdl_body">

		<h2><span>Feito</span> <span>para</span> <span>seu</span> <span>desktop</span></h2>
		<p class="pgdl_lead">Um aplicativo leve e direto, que roda na sua m&aacute;quina. Baixe de gra&ccedil;a e comece a usar em segundos.</p>

		<div class="pgdl_buttons" id="pgdl_buttons"></div>

		<div class="pgdl_meta"><b>v2.4.1</b><i></i><span>48 MB</span><i></i><b class="pgdl_free">Gr&aacute;tis</b></div>

		<div class="pgdl_features">
			<div class="pgdl_feature">
				<div class="pgdl_feature_icon"><span id="pgdl_ic_perf"></span></div>
				<h3>Desempenho nativo</h3>
				<p>C&oacute;digo nativo em cada sistema, com resposta imediata.</p>
			</div>
			<div class="pgdl_feature">
				<div class="pgdl_feature_icon"><span id="pgdl_ic_offline"></span></div>
				<h3>Funciona offline</h3>
				<p>Todos os recursos dispon&iacute;veis mesmo sem internet.</p>
			</div>
			<div class="pgdl_feature">
				<div class="pgdl_feature_icon"><span id="pgdl_ic_secure"></span></div>
				<h3>Seguro por padr&atilde;o</h3>
				<p>Seus dados ficam no computador e n&atilde;o saem dele.</p>
			</div>
		</div>

	</div>
</div>

<!-- //@html-end -->
