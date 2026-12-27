

	// Registrar funcoes de callback
	// - obtencao de dados
	cm_register_object_callback( 'jinterface_data', jinterface_data_engine_component_get);
	cm_register_reply_callback(  'jinterface_data', jinterface_data_engine_reply);
	cm_register_clean_callback(  'jinterface_data', jinterface_data_engine_clean);
	cm_register_cleanup_callback('jinterface_data', jinterface_data_engine_cleanup);

	// - obtencao de templates
	cm_register_object_callback( 'jinterface_template', jinterface_template_engine_get);
	cm_register_reply_callback(  'jinterface_template', jinterface_template_engine_reply);
	cm_register_clean_callback(  'jinterface_template', jinterface_template_engine_clean);
	cm_register_cleanup_callback('jinterface_template', jinterface_template_engine_cleanup);

