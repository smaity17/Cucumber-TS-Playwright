import * as os from 'os';

export class PlatformInfo {
    getBroswerInfo(): { name: string, version: string } | null {
        const userAgent = navigator.userAgent;
        let browserName = 'unknown';
        let browserVersion = 'unknown';
        if (userAgent.includes('Chrome') && !userAgent.includes('Edge') && !userAgent.includes('OPR')) {
            browserName = 'Chrome';
            browserVersion = userAgent.match(/Chrome\/(\d+\.\d+\.\d+\.\d+)/)?.[1] || 'unknown';
        } else if (userAgent.includes('Firefox')) {
            browserName = 'Firefox';
            browserVersion = userAgent.match(/Firefox\/(\d+\.\d+)/)?.[1] || 'unknown';
        } else if (userAgent.includes('Safari') && !userAgent.includes('Chrome')) {
            browserName = 'Safari';
            browserVersion = userAgent.match(/Version\/(\d+\.\d+)/)?.[1] || 'unknown';
        } else if (userAgent.includes('Edge')) {
            browserName = 'Edge';
            browserVersion = userAgent.match(/Edg\/(\d+\.\d+)/)?.[1] || 'unknown';
        } else if (userAgent.includes('OPR')) {
            browserName = 'Opera';
            browserVersion = userAgent.match(/OPR\/(\d+\.\d+)/)?.[1] || 'unknown';
        } else if (userAgent.includes('MSIE') || userAgent.includes('Trident')) {
            browserName = 'Internet Explorer';
            browserVersion = userAgent.match(/(?:MSIE |rv:)(\d+\.\d+)/)?.[1] || 'unknown';
        }
        return browserName !== 'unknown' ? { name: browserName, version: browserVersion } : null;
    }
    getOsInfo(){
        return {name: os.type(), version: os.release()}
    }
}