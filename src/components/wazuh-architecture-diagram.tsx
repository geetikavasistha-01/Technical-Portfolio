export function WazuhArchitectureDiagram() {
  return (
    <figure className="rounded-lg border border-border bg-background/70 p-4">
      <div className="flex items-center justify-between mb-3">
        <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
          Planned Lab Architecture — Isolated Telemetry Pipeline
        </span>
        <span className="font-mono text-[11px] text-primary">
          Ports 1514 / 1515
        </span>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 items-stretch text-xs">
        {/* Windows Endpoint */}
        <div className="rounded-md border border-border bg-card p-3 flex flex-col justify-between">
          <div>
            <div className="font-mono text-[11px] text-primary mb-1">
              Windows 10 / 11 Endpoint
            </div>
            <div className="font-medium text-foreground">Wazuh Agent</div>
            <ul className="mt-1.5 space-y-1 text-[11px] text-muted-foreground">
              <li>• Security / System EventChannel (4624, 4625, 7045)</li>
              <li>• Syscheck FIM (C:\Lab-Monitor\)</li>
            </ul>
          </div>
        </div>

        {/* Transport / Isolation */}
        <div className="flex flex-col justify-center items-center rounded-md border border-dashed border-border bg-muted/20 p-3 text-center">
          <span className="font-mono text-[11px] text-muted-foreground">
            Host-Only Lab Subnet
          </span>
          <span className="my-1 font-mono text-xs text-primary">
            1514/tcp &amp; 1515/tcp
          </span>
          <span className="text-[11px] text-muted-foreground">
            Isolated internal network; no public exposure
          </span>
        </div>

        {/* Ubuntu Server */}
        <div className="rounded-md border border-primary/30 bg-card p-3 flex flex-col justify-between">
          <div>
            <div className="font-mono text-[11px] text-primary mb-1">
              Ubuntu Server LTS
            </div>
            <div className="font-medium text-foreground">Wazuh Central Stack</div>
            <ul className="mt-1.5 space-y-1 text-[11px] text-muted-foreground">
              <li>• Wazuh Manager (custom rules 100100–100399)</li>
              <li>• Wazuh Indexer &amp; Dashboard (443/tcp)</li>
              <li>• Alert triage &amp; SOC investigation</li>
            </ul>
          </div>
        </div>
      </div>
      <figcaption className="sr-only">
        Planned isolated Wazuh SIEM lab architecture from Windows 10/11
        endpoint agent to Ubuntu Server LTS hosting Wazuh Manager, Indexer, and
        Dashboard.
      </figcaption>
    </figure>
  );
}
