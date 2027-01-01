/**
 * git's settings for a call that uses the network, in the harness's own code and in the scripts it writes: git gives up
 * on a transfer that stays under 1000 bytes a second for 60 seconds, where it would otherwise wait for ever on a stalled
 * connection (TASK-136). They go before git's command word.
 */
export declare const OVER_NETWORK: readonly ["-c", "http.lowSpeedLimit=1000", "-c", "http.lowSpeedTime=60"];
