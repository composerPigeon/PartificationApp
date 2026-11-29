import {useState, type SubmitEvent} from 'react'
import {useNavigate} from '@tanstack/react-router'
import {authService, projectManager} from '../../services'
import {useSubmitting} from '../form'
import {useView} from '../useView'

type ProjectSource = 'demo' | 'upload'

export function useQuickCreateProject() {
    const navigate = useNavigate()
    const submitting = useSubmitting()
    const view = useView()
    const [source, setSource] = useState<ProjectSource>('demo')
    const [name, setName] = useState('')
    const [file, setFile] = useState<File | null>(null)
    const [progress, setProgress] = useState('')
    const isIncomplete = source === 'upload' && (!name.trim() || !file)

    function onPageConvertProgress(count: number, total: number) {
        setProgress(`Saving page ${count} of ${total}…`)
    }

    async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
        event.preventDefault()
        if (isIncomplete) return
        await submitting.submit(async () => {
            const userId = authService.currentAccount?.userId
            if (!userId) throw new Error('Select an account to create a project.')
            setProgress('Preparing PDF…')
            try {
                const project = source === 'demo'
                    ? await projectManager.createDemoProject(onPageConvertProgress)
                    : await projectManager.createProject(name, file!, onPageConvertProgress, {
                        title: '', subtitle: '', author: '', authorDate: '', genre: '',
                    }, false)
                await navigate({to: '/$userId/$projectName', params: {userId, projectName: project.projectName}})
            } finally {
                setProgress('')
            }
        }, 'Unable to create the project.')
    }

    return {
        source, progress, isIncomplete, handleSubmit,
        selectSource(value: ProjectSource) {
            // eslint-disable-next-line react-hooks/immutability -- The view accessor delegates to a React state setter.
            view.error = null
            setSource(value)
        },
        get name() { return name },
        set name(value: string) { setName(value) },
        get file() { return file },
        set file(selected: File | null) {
            view.error = null
            if (selected && (!/\.pdf$/i.test(selected.name) || !selected.size)) {
                setFile(null)
                view.error = 'Choose a non-empty PDF file.'
                return
            }
            setFile(selected)
        },
    }
}
