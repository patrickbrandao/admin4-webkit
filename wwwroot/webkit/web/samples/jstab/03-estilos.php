<?php
	// @title: Estilos
	// @description: A mesma estrutura de guias em todos os estilos disponíveis (win7, winxp, ie9, of11, yoo, minui-light e minui-dark), com ícones e guias fecháveis.
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	// Estilo win7 - Windows 7, estilo padrao
	jstab('jstab004', {
		style: "win7", height: 120,
		tabs: {
			info: { label: 'Bug', icon: 'bug-plankton', html: 'HTML-BUG' },
			issue: { label: 'Issue', icon: 'bug-red', html: 'HTML-ISSUE' },
			trace: { label: 'Trace', icon: 'bug-side', html: 'HTML-TRACE' },
			release: { label: 'Release', icon: 'box-close-black', html: 'HTML-RELEASE', closeable: 1 },
			alerts: { label: 'Alerts', icon: 'at-sign-balloon', html: 'HTML-ALERTS', closeable: 1 }
		}
	});

	// Estilo winxp - Windows XP
	jstab('jstab005', {
		style: "winxp", height: 120,
		tabs: {
			info: { label: 'Bug', icon: 'bug-plankton', html: 'HTML-BUG' },
			issue: { label: 'Issue', icon: 'bug-red', html: 'HTML-ISSUE' },
			trace: { label: 'Trace', icon: 'bug-side', html: 'HTML-TRACE' },
			release: { label: 'Release', icon: 'box-close-black', html: 'HTML-RELEASE', closeable: 1 },
			alerts: { label: 'Alerts', icon: 'at-sign-balloon', html: 'HTML-ALERTS', closeable: 1 }
		}
	});

	// Estilo ie9 - Internet Explorer 9
	jstab('jstab006', {
		style: "ie9", height: 120,
		tabs: {
			info: { label: 'Bug', icon: 'bug-plankton', html: 'HTML-BUG' },
			issue: { label: 'Issue', icon: 'bug-red', html: 'HTML-ISSUE' },
			trace: { label: 'Trace', icon: 'bug-side', html: 'HTML-TRACE' },
			release: { label: 'Release', icon: 'box-close-black', html: 'HTML-RELEASE', closeable: 1 },
			alerts: { label: 'Alerts', icon: 'at-sign-balloon', html: 'HTML-ALERTS', closeable: 1 }
		}
	});

	// Estilo of11 - Office 11 on-line
	jstab('jstab007', {
		style: "of11", height: 120,
		tabs: {
			info: { label: 'Bug', icon: 'bug-plankton', html: 'HTML-BUG' },
			issue: { label: 'Issue', icon: 'bug-red', html: 'HTML-ISSUE' },
			trace: { label: 'Trace', icon: 'bug-side', html: 'HTML-TRACE' },
			release: { label: 'Release', icon: 'box-close-black', html: 'HTML-RELEASE', closeable: 1 },
			alerts: { label: 'Alerts', icon: 'at-sign-balloon', html: 'HTML-ALERTS', closeable: 1 }
		}
	});

	// Estilo yoo - painel YOOtheme
	jstab('jstab008', {
		style: "yoo", height: 120,
		tabs: {
			info: { label: 'Bug', icon: 'bug-plankton', html: 'HTML-BUG' },
			issue: { label: 'Issue', icon: 'bug-red', html: 'HTML-ISSUE' },
			trace: { label: 'Trace', icon: 'bug-side', html: 'HTML-TRACE' },
			release: { label: 'Release', icon: 'box-close-black', html: 'HTML-RELEASE', closeable: 1 },
			alerts: { label: 'Alerts', icon: 'at-sign-balloon', html: 'HTML-ALERTS', closeable: 1 }
		}
	});

	// Estilo minui-light - MinUI claro (icones Lucide por padrao)
	jstab('jstab009', {
		style: "minui-light", height: 120,
		tabs: {
			info: { label: 'Bug', icon: 'bug', html: 'HTML-BUG' },
			issue: { label: 'Issue', icon: 'circle-alert', html: 'HTML-ISSUE' },
			trace: { label: 'Trace', icon: 'activity', html: 'HTML-TRACE' },
			release: { label: 'Release', icon: 'package', html: 'HTML-RELEASE', closeable: 1 },
			alerts: { label: 'Alerts', icon: 'bell', html: 'HTML-ALERTS', closeable: 1 }
		}
	});

	// Estilo minui-dark - MinUI escuro (icones Lucide por padrao)
	jstab('jstab010', {
		style: "minui-dark", height: 120,
		tabs: {
			info: { label: 'Bug', icon: 'bug', html: 'HTML-BUG' },
			issue: { label: 'Issue', icon: 'circle-alert', html: 'HTML-ISSUE' },
			trace: { label: 'Trace', icon: 'activity', html: 'HTML-TRACE' },
			release: { label: 'Release', icon: 'package', html: 'HTML-RELEASE', closeable: 1 },
			alerts: { label: 'Alerts', icon: 'bell', html: 'HTML-ALERTS', closeable: 1 }
		}
	});

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<div class="demo-grid">
	<div>
		<p class="demo-label">win7: Windows 7, estilo padrão</p>
		<div id="jstab004"></div>
	</div>
	<div>
		<p class="demo-label">winxp: Windows XP</p>
		<div id="jstab005"></div>
	</div>
	<div>
		<p class="demo-label">ie9: Internet Explorer 9</p>
		<div id="jstab006"></div>
	</div>
	<div>
		<p class="demo-label">of11: Office 11 on-line</p>
		<div id="jstab007"></div>
	</div>
	<div>
		<p class="demo-label">yoo: painel YOOtheme</p>
		<div id="jstab008"></div>
	</div>
	<div>
		<p class="demo-label">minui-light: MinUI claro</p>
		<div id="jstab009"></div>
	</div>
	<div>
		<p class="demo-label">minui-dark: MinUI escuro</p>
		<div id="jstab010"></div>
	</div>
</div>

<!-- //@html-end -->