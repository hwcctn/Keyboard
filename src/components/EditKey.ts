type ZoneId = 'lt'|'rt'|'lbUp'|'lbLeft'|'lbRight'|'lbDown'|'rbA'|'rbB'|'rbX'|'rbY'
type LayoutPayload = {
    projectId:string,
    isMobile:boolean
    zoneToKey: Partial<Record<ZoneId, string|null>>
   
  }
  