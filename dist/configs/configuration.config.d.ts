export interface DatabaseConfig {
    host: string;
    port: number;
    uri: string;
}
export declare const database_config: () => {
    database: {
        host: string;
        port: number;
        uri: string;
    };
};
export declare const firebase_config: {
    type: string;
    project_id: string;
    private_key_id: string;
    private_key: string;
    client_email: string;
    client_id: string;
    auth_uri: string;
    token_uri: string;
    auth_provider_x509_cert_url: string;
    client_x509_cert_url: string;
    universe_domain: string;
};
