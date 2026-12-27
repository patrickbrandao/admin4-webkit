
/*

	variaveis de cenario, possui tamanho do palco, documento e resolucao
	camada de abstracao para permitir compatibilidade com todos os navegadores

*/
// carregar variaveis do scenario
function getscenario(){

	var scenario = {
		// tamanho do palco, area visivel
		width: 0,
		height: 0,
		
		// tamanho do documento (considerando parte nao visivel)
		doc_width: 0,
		doc_height: 0

	};


	// obter tamanho da area visivel
	if(typeof( window.innerWidth )=='number'){
		scenario.width = (window.innerWidth);
		scenario.height = (window.innerHeight);
	}else if(typeof( document.body.offsetWidth )=='number'){
		scenario.width = (document.body.offsetWidth);
		scenario.height = (document.body.offsetHeight);
	}else if(typeof(document.body.clientWidth )=='number'){
		scenario.width = (document.body.clientWidth);
		scenario.height = (document.body.clientHeight);
	}
	// em caso de problemas
	if(!scenario.width) scenario.width = 1200;
	if(!scenario.height) scenario.height = 800;

	// obter tamanho do documento
	scenario.doc_width = (scenario.width);
	scenario.doc_height = (scenario.height);
	if(typeof(document.body.offsetHeight)=='number'){
		scenario.doc_width = document.body.offsetWidth;
		scenario.doc_height = document.body.offsetHeight;
	}else if(typeof(document.documentElement.offsetHeight) == 'number'){
		scenario.doc_width = document.documentElement.offsetWidth;
		scenario.doc_height = document.documentElement.offsetHeight;
	}

	return(scenario);
	
}
