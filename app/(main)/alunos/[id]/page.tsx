"use claient"

import { alunoService } from "@/services/aluno-service"

export defaut function AlunoDetahes(){

    const parametros =useParams()
    const [buscando,setBuscando]=useState(false)
    const[aluno,setAluno]= useState()
     const notificacao = useRef<Toast>(null)
     
    const buscarAluno = useCallback(async () => {
            setBuscando(true)
            try {
                const aluno = await alunoService.buscarPorId(Number(parametros.id))
                setAluno(aluno) 
            } catch {
                notificacao.current?.show({
                    summary: 'Erro ao carregar os dados!',
                    severity: 'warn',
                    detail: 'Não foi possível carregar os dados do aluno.'
                })
            } finally {
                setBuscando(false)
            }
        }, [parametros])
    
        useEffect(() => {
            buscarAluno()
        }, [buscarAluno])

    return(
        <div>
        
        <toast ref={notificacao}</div>

    )
}
