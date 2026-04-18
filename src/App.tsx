/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, useSpring, useMotionValue } from 'motion/react';
import { 
  Shield, 
  Cpu, 
  Zap, 
  Lock, 
  BarChart3, 
  ArrowUpRight,
  Globe,
  Terminal,
  Activity,
  Layers,
  ChevronRight,
  ArrowLeft,
  AlertCircle,
  LogOut,
  User as UserIcon
} from 'lucide-react';
import React, { useState, useEffect } from 'react';
import { auth, signInWithGoogle, logout } from './firebase';
import { onAuthStateChanged, User } from 'firebase/auth';

// --- Sub-components adapted to the Cyberpunk-Luxury-Trust Vibe ---

const Scanlines = () => <div className="scanlines" aria-hidden="true" />;

const CursorGlow = () => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 25, stiffness: 150 };
  const springX = useSpring(mouseX, springConfig);
  const springY = useSpring(mouseY, springConfig);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX - 150);
      mouseY.set(e.clientY - 150);
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <motion.div
      style={{
        left: springX,
        top: springY,
      }}
      className="fixed w-[300px] h-[300px] rounded-full pointer-events-none z-[110] bg-neon-cyan/5 blur-[80px]"
    />
  );
};

const Rail = ({ onBack, showBack }: { onBack?: () => void, showBack?: boolean }) => (
  <aside className="rail">
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.1 }}
      className="text-neon-cyan cursor-pointer"
      onClick={onBack}
    >
      {showBack ? <ArrowLeft size={20} /> : <Terminal size={20} />}
    </motion.div>
    <div className="rail-text">{showBack ? 'SOVEREIGN_SYSTEM_DASHBOARD' : 'CORE_NETWORK / SYSTEM_READY / VX-7000'}</div>
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.2 }}
      className="text-text-secondary/20"
    >
      <Globe size={20} />
    </motion.div>
  </aside>
);

const HeaderArea = ({ title, user }: { title: string, user: User | null }) => {
  return (
    <header className="header-area py-6 md:py-0">
      <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-8 w-full">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          whileHover={{ scale: 1.05 }}
          transition={{ delay: 0.4, type: "spring", damping: 20 }}
          className="flex items-center gap-4 cursor-pointer group"
        >
          <div className="relative">
            <motion.div
              whileHover={{ rotate: 360, scale: 1.2 }}
              transition={{ duration: 0.8, ease: "easeInOut" }}
              className="z-10 relative"
            >
              <Cpu className="text-neon-cyan w-6 h-6" />
            </motion.div>
            <div className="absolute inset-0 bg-neon-cyan/20 blur-md rounded-full group-hover:bg-neon-cyan/40 transition-colors" />
          </div>
          <span className="text-xl font-display font-bold tracking-[-1px] text-white underline decoration-neon-cyan/20 underline-offset-8 group-hover:text-neon-cyan group-hover:decoration-neon-cyan transition-all duration-300">
            {title}
          </span>
        </motion.div>

        {user && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex items-center gap-3 md:pl-8 md:border-l border-border"
          >
            <div className="w-8 h-8 rounded-full border border-neon-cyan/30 overflow-hidden bg-dark-secondary flex-shrink-0">
              {user.photoURL ? (
                <img src={user.photoURL} alt="User" referrerPolicy="no-referrer" />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-neon-cyan">
                  <UserIcon size={16} />
                </div>
              )}
            </div>
            <div className="flex flex-col">
              <span className="text-[9px] font-display text-text-secondary uppercase tracking-[1px]">Operator</span>
              <span className="text-[11px] font-display text-white font-bold">{user.displayName || 'SECURE_NODE'}</span>
            </div>
            <button 
              onClick={logout}
              className="ml-auto md:ml-4 p-2 text-text-secondary hover:text-neon-magenta transition-colors"
              title="Terminate Session"
            >
              <LogOut size={16} />
            </button>
          </motion.div>
        )}
      </div>
      
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        whileHover={{ scale: 1.05, filter: "brightness(1.2)" }}
        transition={{ delay: 0.5 }}
        className="status-indicator text-neon-green cursor-default group whitespace-nowrap"
      >
        <motion.div 
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="dot-glow bg-neon-green/80 group-hover:shadow-[0_0_15px_var(--color-neon-green)] transition-shadow" 
        />
        <span className="uppercase font-display group-hover:text-white transition-colors">Sovereign_Protocol_Active</span>
      </motion.div>
    </header>
  );
};

const SidebarArea = ({ onNavigate }: { onNavigate: (view: any) => void }) => (
  <aside className="sidebar-area">
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-12">
      <div className="animate-reveal" style={{ animationDelay: '0.6s' }}>
        <span className="label-accent mb-6 block">Telemetry_Stream</span>
        <div className="space-y-10">
          {[
            { icon: Zap, val: '402.8 GB/s', label: 'Network_Throughput', color: 'cyan' },
            { icon: BarChart3, val: '0.0012ms', label: 'Jitter_Variance', color: 'magenta' }
          ].map((stat, i) => (
            <div key={i} className="group cursor-default">
              <span className="text-4xl font-display font-bold block group-hover:text-neon-cyan transition-colors duration-300">
                {stat.val}
              </span>
              <span className="text-[10px] text-text-secondary uppercase tracking-[2px] mt-1 block">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="animate-reveal" style={{ animationDelay: '0.7s' }}>
        <span className="label-accent mb-6 block">Grid_Invariants</span>
        <div className="grid gap-6">
          {[
            { id: 'vault', title: 'Sovereign_Vault', desc: 'Immutable jurisdictional data control.', tech: 'ZKP_ENCRYPTION_V9' },
            { id: 'defense', title: 'Reactive_Defense', desc: 'Autonomous threat neutralizers.', tech: 'AI_SENTINEL_MESH' }
          ].map((item, i) => (
            <motion.div 
              key={i} 
              whileHover={{ y: -8, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onNavigate(item.id)}
              className="neon-card group overflow-hidden"
            >
              <div className="relative z-10">
                 <h3 className="group-hover:text-neon-cyan transition-colors">{item.title}</h3>
                 <p className="mb-2">{item.desc}</p>
                 <motion.div 
                   initial={{ opacity: 0, height: 0 }}
                   whileHover={{ opacity: 1, height: 'auto' }}
                   className="pt-4 border-t border-neon-cyan/20 text-[9px] font-display text-neon-cyan/60 flex items-center justify-between"
                 >
                   <span>CORE_PROTOCOL: {item.tech}</span>
                   <ArrowUpRight className="w-3 h-3" />
                 </motion.div>
              </div>
              
              {/* Hover "Touch" Effect Background */}
              <div className="absolute inset-0 bg-gradient-to-br from-neon-cyan/0 via-neon-cyan/5 to-neon-cyan/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
            </motion.div>
          ))}
        </div>
      </div>
    </div>

    <div className="mt-auto pt-12 animate-reveal" style={{ animationDelay: '0.8s' }}>
      <span className="label-accent mb-4 block">Deployment_Zone</span>
      <div className="text-2xl font-display font-bold text-neon-magenta">INSTITUTIONAL</div>
      <div className="text-[10px] text-text-secondary uppercase tracking-[2px] mt-1">Cluster: APAC_SINGAPORE_04</div>
    </div>
  </aside>
);

const VaultDashboard = () => (
  <main className="main-area">
    <div className="relative z-10 w-full max-w-5xl">
       <div className="flex flex-col sm:flex-row sm:items-center gap-6 mb-12">
          <div className="p-4 border border-neon-cyan bg-neon-cyan/5 w-fit">
             <Lock className="text-neon-cyan w-8 h-8 sm:w-12 sm:h-12" />
          </div>
          <div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-white mb-2">SOVEREIGN_VAULT</h2>
            <p className="text-text-secondary font-display text-[10px] tracking-[4px] uppercase text-neon-cyan">Zero_Knowledge_Access_Protocol</p>
          </div>
       </div>

       <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <div className="neon-card bg-dark-secondary/20 flex flex-col justify-between h-48">
             <span className="label-accent">Storage_Integrity</span>
             <div className="text-5xl font-display font-bold text-white">99.999%</div>
             <p className="text-[10px] text-text-secondary opacity-60">Verified across 1,024 distributed ledger segments.</p>
          </div>
          <div className="neon-card bg-dark-secondary/20 flex flex-col justify-between h-48">
             <span className="label-accent">Active_Sessions</span>
             <div className="text-5xl font-display font-bold text-neon-magenta">004_SECURE</div>
             <p className="text-[10px] text-text-secondary opacity-60">Authentication tokens valid for 00:04:12.</p>
          </div>
       </div>

       <div className="border border-border p-8 bg-dark-secondary/5 font-display">
          <h4 className="text-xs text-white mb-6 tracking-[2px]">VAULT_OPERATIONS_HISTORY</h4>
          <div className="space-y-4 text-[10px] text-text-secondary">
             {['FETCH_ARCHIVE_8892', 'SECURE_TRANSIT_INITIATED', 'KEY_ROTATION_SUCCESS', 'ENCRYPTION_LAYER_REINFORCED'].map((op, i) => (
               <div key={i} className="flex justify-between items-center border-b border-border/20 pb-2">
                 <span>{op}</span>
                 <span className="text-neon-cyan">{new Date().toLocaleTimeString()}</span>
               </div>
             ))}
          </div>
       </div>
    </div>
  </main>
);

const DefenseDashboard = () => (
  <main className="main-area">
    <div className="relative z-10 w-full max-w-5xl">
       <div className="flex flex-col sm:flex-row sm:items-center gap-6 mb-12">
          <div className="p-4 border border-neon-magenta bg-neon-magenta/5 w-fit">
             <Shield className="text-neon-magenta w-8 h-8 sm:w-12 sm:h-12" />
          </div>
          <div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-white mb-2">REACTIVE_DEFENSE</h2>
            <p className="text-text-secondary font-display text-[10px] tracking-[4px] uppercase text-neon-magenta">Autonomous_Sentinel_Network</p>
          </div>
       </div>

       <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <div className="neon-card border-neon-magenta/20 bg-dark-secondary/20 flex flex-col justify-between h-48">
             <span className="label-accent text-neon-magenta">Threat_Detection</span>
             <div className="text-5xl font-display font-bold text-white">NOMINAL</div>
             <p className="text-[10px] text-text-secondary opacity-60">Scanning 40M+ attack vectors per second.</p>
          </div>
          <div className="neon-card border-neon-magenta/20 bg-dark-secondary/20 flex flex-col justify-between h-48">
             <span className="label-accent text-neon-magenta">Mesh_Health</span>
             <div className="text-5xl font-display font-bold text-neon-green">STABLE_98%</div>
             <p className="text-[10px] text-text-secondary opacity-60">Sentinel nodes active across all 12 jurisdictional zones.</p>
          </div>
       </div>

       <div className="border border-border p-8 bg-dark-secondary/5 font-display">
          <h4 className="text-xs text-white mb-6 tracking-[2px]">THREAT_INTERCEPTION_LOGS</h4>
          <div className="space-y-4 text-[10px] text-text-secondary">
             {['DDoS_ATTEMPT_MITIGATED', 'ANOMALY_FILTERED', 'BRUTE_FORCE_BLOCKED', 'SENTINEL_RELAY_SYNC'].map((op, i) => (
               <div key={i} className="flex justify-between items-center border-b border-border/20 pb-2">
                 <span>{op}</span>
                 <span className="text-neon-magenta">{new Date().toLocaleTimeString()}</span>
               </div>
             ))}
          </div>
       </div>
    </div>
  </main>
);

const MainArea = ({ onInitiate }: { onInitiate: () => void }) => (
  <main className="main-area">
    <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[800px] h-[800px] bg-neon-cyan/5 rounded-full blur-[120px] pointer-events-none" />
    
    <div className="relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="flex items-center gap-4 mb-10">
          <div className="h-[1px] w-12 bg-neon-cyan" />
          <span className="label-accent">Access_Authorized_V2.4</span>
        </div>

        <h1 className="text-5xl sm:text-7xl md:text-[8rem] lg:text-[9rem] font-display font-bold leading-[0.9] text-white">
          THE <motion.span 
            className="cursor-pointer transition-colors duration-500"
            animate={{ 
              color: 'var(--color-neon-cyan)',
              textShadow: '0 0 0px var(--color-neon-cyan)'
            }}
            whileHover={{ 
              color: ['#00D9FF', '#007AFF', '#3B82F6', '#00D9FF'],
              textShadow: [
                '0 0 20px rgba(0, 217, 255, 0.8)',
                '0 0 25px rgba(0, 122, 255, 0.8)',
                '0 0 30px rgba(59, 130, 246, 0.8)',
                '0 0 20px rgba(0, 217, 255, 0.8)'
              ],
              transition: { 
                duration: 2, 
                repeat: Infinity,
                ease: "linear"
              }
            }}
          >
            FUTURE
          </motion.span> <br />
          IS_SECURE.
        </h1>
        
        <p className="text-lg text-text-secondary mt-10 max-w-xl leading-relaxed font-normal">
          Architecting institutional-grade web environments that fusion bleeding-edge cyber-aesthetics with immutable stability. Pure performance for the discerning visionary.
        </p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="mt-12"
        >
          <button 
            className="btn-cta group"
            onClick={onInitiate}
          >
            Initiate_Protocol
            <ArrowUpRight className="ml-3 w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </button>
        </motion.div>
      </motion.div>
    </div>
  </main>
);

const SovereignDashboard = () => (
  <main className="main-area">
    <div className="relative z-10 w-full max-w-5xl">
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-16">
          <div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-white mb-2">SYSTEM_OVERVIEW</h2>
            <p className="text-text-secondary font-display text-xs tracking-[4px]">GLOBAL_REAL_TIME_MONITORING</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {[
            { 
              label: 'Security_Status', 
              val: 'SECURE', 
              sub: 'Threat level: Minimal', 
              icon: Shield, 
              color: 'text-neon-cyan', 
              detail: 'ACTIVE_FIREWALL_v4',
              hoverAnim: { rotateY: 180, scale: 1.1, filter: "drop-shadow(0 0 8px #00D9FF)" }
            },
            { 
              label: 'Active_Nodes', 
              val: '1,204', 
              sub: 'Latency: 0.04ms', 
              icon: Activity, 
              color: 'text-neon-magenta', 
              detail: 'SYNC_STABLE_100%',
              hoverAnim: { scale: [1, 1.3, 1], filter: ["none", "drop-shadow(0 0 8px #FF006E)", "none"], transition: { repeat: Infinity, duration: 0.8 } }
            },
            { 
              label: 'Infrastructure', 
              val: 'HARDENED', 
              sub: '99.9% Efficiency', 
              icon: Layers, 
              color: 'text-neon-green', 
              detail: 'MESH_ENCRYPTED',
              hoverAnim: { y: [-2, 2, -2], skew: [0, 5, 0], filter: "drop-shadow(0 0 8px #00FFA3)", transition: { repeat: Infinity, duration: 2 } }
            }
          ].map((item, i) => (
            <motion.div 
              key={i} 
              whileHover={{ y: -10, scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              className="neon-card group h-full overflow-hidden"
            >
              <div className="relative z-10">
                <div className="flex justify-between items-start mb-8">
                  <motion.div whileHover={item.hoverAnim}>
                    <item.icon className={`${item.color} w-6 h-6 relative z-10 transition-all duration-300`} />
                  </motion.div>
                  <span className="text-[10px] font-display text-text-secondary/40 tracking-[2px]">0{i + 1}</span>
                </div>
                <div className="text-[10px] font-display text-text-secondary uppercase mb-1 tracking-[1px]">{item.label}</div>
                <div className="text-3xl font-display font-bold text-white mb-2 group-hover:text-neon-cyan transition-colors">{item.val}</div>
                <div className="text-[10px] text-text-secondary font-display lowercase opacity-60 tracking-[1px] mb-4">{item.sub}</div>
                
                <motion.div 
                  initial={{ opacity: 0, x: -10 }}
                  whileHover={{ opacity: 1, x: 0 }}
                  className="pt-4 border-t border-white/5 text-[8px] font-display text-neon-cyan/50 tracking-[1px]"
                >
                  STATE: {item.detail}
                </motion.div>
              </div>

              {/* Touching/Hover Glow Background */}
              <div className="absolute inset-0 bg-gradient-to-t from-neon-cyan/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
            </motion.div>
          ))}
        </div>

        <div className="space-y-8">
          <div className="border border-border bg-dark-secondary/10 p-8">
            <div className="flex items-center justify-between mb-8">
              <h3 className="font-display text-sm tracking-[2px] text-white">ACTIVE_LOGS</h3>
              <span className="text-[10px] font-display text-neon-cyan">LIVE_FEED</span>
            </div>
            <div className="space-y-4 font-display text-xs">
               {[
                 'Connection established from 192.168.0.x / Cluster_Alpha',
                 'Security handshake verified / Sovereign_Vault',
                 'Decryption engine initialized / APAC_SINGAPORE',
                 'Monitoring system nominal / Global_Sync'
               ].map((log, i) => (
                 <div key={i} className="flex gap-4 text-text-secondary">
                   <span className="text-neon-cyan">[{new Date().toLocaleTimeString('en-US', { hour12: false })}]</span>
                   <span className="opacity-80">&gt; {log}</span>
                 </div>
               ))}
            </div>
          </div>

          <div className="border border-border bg-dark-secondary/10 p-8">
            <div className="flex items-center justify-between mb-8">
              <h3 className="font-display text-sm tracking-[2px] text-white">THREAT_INTEL_FEED</h3>
              <span className="text-[10px] font-display text-neon-magenta flex items-center gap-2">
                <AlertCircle size={12} className="animate-pulse" />
                EXTERNAL_SOURCES
              </span>
            </div>
            <div className="space-y-4 font-display text-[10px]">
               {[
                 { name: 'Zero-Day Exploit: CVE-2026-X', severity: 'CRITICAL', time: '14:22:10' },
                 { name: 'Brute Force Attempt: Node_77', severity: 'HIGH', time: '13:45:02' },
                 { name: 'DDoS Subsystem Anomaly', severity: 'MEDIUM', time: '12:10:44' },
                 { name: 'Routine IP Range Scan', severity: 'LOW', time: '11:55:18' }
               ].map((threat, i) => (
                 <div key={i} className="flex items-center justify-between border-b border-border/20 pb-3 last:border-0 last:pb-0">
                   <div className="flex items-center gap-4">
                     <span className="text-text-secondary font-mono">[{threat.time}]</span>
                     <span className="text-white font-bold tracking-[0.5px]">{threat.name}</span>
                   </div>
                   <div className="flex items-center gap-3">
                     <span className={`px-2 py-0.5 border ${
                       threat.severity === 'CRITICAL' ? 'border-red-500/50 text-red-500 bg-red-500/5 glow-red' : 
                       threat.severity === 'HIGH' ? 'border-neon-magenta/50 text-neon-magenta bg-neon-magenta/5' : 
                       threat.severity === 'MEDIUM' ? 'border-neon-cyan/50 text-neon-cyan bg-neon-cyan/5' : 
                       'border-text-secondary/50 text-text-secondary bg-text-secondary/5'
                     }`}>
                       {threat.severity}
                     </span>
                   </div>
                 </div>
               ))}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  </main>
);

const FooterArea = () => (
  <footer className="footer-area">
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.9 }}
      className="font-display text-[10px] text-text-secondary uppercase tracking-[2px] hidden md:block"
    >
      Build: v7.2.1-Prod // Hash: a0x_9f2a
    </motion.div>
    
        <div className="flex flex-col md:flex-row gap-6 md:gap-10">
      {['Connectivity', 'Latency', 'Uptime'].map((item, i) => (
        <motion.div 
          key={item}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 + i * 0.1 }}
          className="flex items-center gap-2 group cursor-pointer"
        >
          <span className="w-1 h-1 bg-neon-cyan group-hover:scale-150 transition-transform" />
          <span className="text-[10px] font-display uppercase tracking-[1px] text-text-secondary group-hover:text-white transition-colors">
            {item}
          </span>
        </motion.div>
      ))}
    </div>

    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1.2 }}
      className="font-display text-[10px] text-neon-magenta uppercase tracking-[2px]"
    >
      Clock: {new Date().toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' })} UTC
    </motion.div>
  </footer>
);

// --- Main App ---

export default function App() {
  const [timestamp, setTimestamp] = useState('');
  const [view, setView] = useState<'landing' | 'dashboard' | 'vault' | 'defense'>('landing');
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
      if (!currentUser) {
        setView('landing');
      }
    });

    const tick = () => {
      setTimestamp(new Date().toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    };
    const interval = setInterval(tick, 1000);
    tick();

    return () => {
      unsubscribe();
      clearInterval(interval);
    };
  }, []);

  const handleInitiate = async () => {
    if (user) {
      setView('dashboard');
    } else {
      try {
        await signInWithGoogle();
        setView('dashboard');
      } catch (error) {
        console.error("Auth failed:", error);
      }
    }
  };

  const getHeaderTitle = () => {
    switch(view) {
      case 'dashboard': return 'SOVEREIGN_SYSTEM';
      case 'vault': return 'VAULT_INTERFACE';
      case 'defense': return 'DEFENSE_INTERFACE';
      default: return 'NEXUS_ENTERPRISE';
    }
  };

  return (
    <div className="app-grid bg-dark-base relative selection:bg-neon-cyan/30">
      <Scanlines />
      <CursorGlow />
      
      {/* Visual Depth Elements */}
      <div className="absolute top-0 right-0 w-full h-full pointer-events-none opacity-[0.05]" 
           style={{ backgroundImage: 'radial-gradient(var(--color-neon-cyan) 1px, transparent 0)', backgroundSize: '60px 60px' }} />
      
      <Rail 
        onBack={() => setView('landing')} 
        showBack={view !== 'landing'} 
      />
      <HeaderArea title={getHeaderTitle()} user={user} />
      
      {loading ? (
        <div className="main-area flex items-center justify-center">
          <div className="flex flex-col items-center gap-4">
            <Cpu className="text-neon-cyan w-12 h-12 animate-spin" />
            <span className="label-accent">Initializing_Sovereign_Link...</span>
          </div>
        </div>
      ) : (
        <>
          {view === 'landing' && <MainArea onInitiate={handleInitiate} />}
          {view === 'dashboard' && <SovereignDashboard />}
          {view === 'vault' && <VaultDashboard />}
          {view === 'defense' && <DefenseDashboard />}
        </>
      )}
      
      <SidebarArea onNavigate={(id) => {
        if (!user) {
          handleInitiate();
        } else {
          setView(id as any);
        }
      }} />
      <FooterArea />

      {/* Stability Signals (Trust Anchor) */}
      <div className="hidden lg:flex absolute bottom-4 left-32 opacity-20 gap-12 font-display text-[8px] uppercase tracking-[0.5em] text-white pointer-events-none">
        <span>Network: Operational_State_Alpha</span>
        <span>Identity: Authenticated</span>
        <span>Security: Sovereign_Mode</span>
      </div>
    </div>
  );
}
